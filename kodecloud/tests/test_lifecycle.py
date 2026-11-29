import json
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path
import numpy as np
from mlops.core import FEATURES, generate, validate, train, predict, drift
from mlops.cli import pipeline
from mlops.serve import make_server, probability

class LifecycleTests(unittest.TestCase):
    def test_quality_rejects_bad_data(self):
        for mutate in (lambda d: d.drop(columns=['tenure']),
                       lambda d: d.assign(tenure=float('nan')),
                       lambda d: d.assign(customer_id=0),
                       lambda d: d.assign(churn=2),
                       lambda d: d.assign(monthly_spend=-1)):
            with self.subTest(mutate=mutate):
                with self.assertRaises(ValueError): validate(mutate(generate()))
    def test_training_and_portable_inference(self):
        with tempfile.TemporaryDirectory() as tmp:
            data=generate(); model,metrics=train(data,tmp)
            self.assertGreater(metrics['test_auc'],0.70)
            rows=data.head(10).to_dict('records')
            np.testing.assert_allclose(predict(model,rows),[probability(model,r) for r in rows])
            self.assertEqual(len(json.loads((Path(tmp)/'trials.json').read_text())),4)
    def test_drift_and_retraining(self):
        self.assertFalse(drift(generate(),generate())['drift_detected'])
        self.assertTrue(drift(generate(),generate(seed=43,shift=35))['drift_detected'])
        with tempfile.TemporaryDirectory() as tmp:
            result=pipeline(tmp)
            self.assertTrue(result['retrained'])
            self.assertEqual(result['promoted'],result['candidate_holdout_auc'] >= .7 and
                             result['candidate_holdout_auc'] >= result['champion_holdout_auc']-.01)
            active=json.loads((Path(tmp)/'active-model.json').read_text())
            expected='candidate' if result['promoted'] else 'champion'
            self.assertEqual(active,json.loads((Path(tmp)/expected/'model.json').read_text()))
    def test_http_validation_metrics_and_canary(self):
        with tempfile.TemporaryDirectory() as tmp:
            train(generate(),tmp)
            model=Path(tmp)/'model.json'
            for fraction,expected in [(0,'champion'),(1,'candidate')]:
                server=make_server(model,port=0,candidate_path=model,canary=fraction)
                thread=threading.Thread(target=server.serve_forever,daemon=True); thread.start()
                base=f'http://127.0.0.1:{server.server_port}'
                try:
                    self.assertEqual(json.load(urllib.request.urlopen(base+'/health'))['status'],'ok')
                    def request(row):
                        return urllib.request.Request(base+'/predict',data=json.dumps(row).encode(),headers={'Content-Type':'application/json'})
                    result=json.load(urllib.request.urlopen(request({'tenure':20,'monthly_spend':70,'support_calls':2})))
                    self.assertEqual(result['route'],expected)
                    self.assertTrue(0 <= result['churn_probability'] <= 1)
                    with self.assertRaises(urllib.error.HTTPError) as error:
                        urllib.request.urlopen(request({'tenure':-1}))
                    self.assertEqual(error.exception.code,400)
                    metrics=urllib.request.urlopen(base+'/metrics').read().decode()
                    self.assertIn('kodecloud_errors_total 1',metrics)
                finally:
                    server.shutdown(); server.server_close(); thread.join()
if __name__=='__main__': unittest.main()
