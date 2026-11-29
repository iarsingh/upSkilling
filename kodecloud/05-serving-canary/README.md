# Model serving, containers and Kubernetes

Install `requirements.txt` first. Run from the `kodecloud` root:

```bash
.venv/bin/python 05-serving-canary/run.py
```

Trains a portable JSON model and serves actual inference using the Python HTTP server.
The API validates finite, non-negative inputs and exposes health and Prometheus metrics.
Canary routing chooses the candidate independently for each request; the percentage is
statistical, not an exact request count. This is application-level traffic splitting.

Start the basic API:
```bash
.venv/bin/python -m mlops.serve --model 05-serving-canary/artifacts/model.json
```
In another terminal:
```bash
curl http://127.0.0.1:8000/health
curl -X POST http://127.0.0.1:8000/predict -H 'Content-Type: application/json' -d '{"tenure":20,"monthly_spend":70,"support_calls":2}'
curl http://127.0.0.1:8000/metrics
```

Train a distinct candidate and send 20% of traffic to it:
```bash
.venv/bin/python -m mlops.cli capstone
.venv/bin/python -m mlops.serve --model 08-capstone-churn-platform/artifacts/champion/model.json --candidate 08-capstone-churn-platform/artifacts/candidate/model.json --canary 0.2
```
Stop the first API with Ctrl-C before starting another on port 8000. Roll back by restarting
with `--canary 0`; promote by serving `active-model.json` after inspecting the holdout gate.

Container-only execution:
```bash
docker build -t kodecloud-mlops:local .
docker run --rm -p 127.0.0.1:8000:8000 kodecloud-mlops:local
```
Local Kubernetes (Docker running, kind and kubectl installed):
```bash
bash scripts/local-cluster.sh
kubectl --context kind-kodecloud -n kodecloud port-forward svc/churn-api 8000:8000
```
In another terminal, scale and inspect:
```bash
kubectl --context kind-kodecloud -n kodecloud scale deployment/churn-api --replicas=3
kubectl --context kind-kodecloud -n kodecloud get pods
```
Kubernetes uses a reproducible model trained at image build time. To deploy a particular
capstone model, replace `/app/artifacts/model.json` in a derived image and use a new image tag.


Pass `--output /path/to/new/artifacts` to keep multiple independent runs.
