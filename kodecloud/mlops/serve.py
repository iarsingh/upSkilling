"""Standard-library HTTP inference; JSON weights avoid executable model deserialization."""
import argparse
import json
import math
import random
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

FEATURES = ["tenure", "monthly_spend", "support_calls"]

def probability(model, row):
    values = [float(row[k]) for k in FEATURES]
    if not all(math.isfinite(v) and v >= 0 for v in values):
        raise ValueError("Features must be finite and non-negative")
    score = model["intercept"] + sum((v-m)/s*c for v,m,s,c in zip(values,model["mean"],model["scale"],model["coef"]))
    return 1 / (1 + math.exp(-max(-700, min(700, score))))

def make_server(model_path, host="127.0.0.1", port=8000, candidate_path=None, canary=0.0, feature_repo=None):
    if not 0 <= canary <= 1: raise ValueError("canary must be between 0 and 1")
    champion = json.loads(Path(model_path).read_text())
    candidate = json.loads(Path(candidate_path).read_text()) if candidate_path else champion
    store = None
    if feature_repo:
        from feast import FeatureStore
        store = FeatureStore(repo_path=str(Path(feature_repo).resolve()))
    stats = {"champion": 0, "candidate": 0, "errors": 0, "seconds": 0.0}
    lock = threading.Lock(); rng = random.Random(42)
    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *args): pass
        def respond(self, code, value, mime="application/json"):
            payload = value.encode() if isinstance(value,str) else json.dumps(value).encode()
            self.send_response(code); self.send_header("Content-Type", mime)
            self.send_header("Content-Length", str(len(payload))); self.end_headers(); self.wfile.write(payload)
        def do_GET(self):
            if self.path == "/health": return self.respond(200, {"status":"ok", "version":champion["version"]})
            if self.path == "/metrics":
                with lock: snapshot = dict(stats)
                text = "".join(f'kodecloud_predictions_total{{model="{k}"}} {snapshot[k]}\n' for k in ["champion","candidate"])
                text += f'kodecloud_errors_total {snapshot["errors"]}\nkodecloud_prediction_seconds_sum {snapshot["seconds"]}\n'
                return self.respond(200, text, "text/plain; version=0.0.4")
            self.respond(404, {"error":"Not found"})
        def do_POST(self):
            if self.path != "/predict": return self.respond(404, {"error":"Not found"})
            started = time.perf_counter()
            try:
                length = int(self.headers.get("Content-Length",0))
                if not 0 < length <= 65536: raise ValueError("Body must be 1–65536 bytes")
                row = json.loads(self.rfile.read(length))
                if not isinstance(row, dict): raise ValueError("Request body must be a JSON object")
                if store is not None and "customer_id" in row:
                    identifier = row["customer_id"]
                    if type(identifier) is not int or identifier < 0: raise ValueError("customer_id must be a non-negative integer")
                    values = store.get_online_features(features=["customer_stats:"+f for f in FEATURES],
                        entity_rows=[{"customer_id":identifier}]).to_dict()
                    row = {f: values[f][0] for f in FEATURES}
                    if any(v is None for v in row.values()): raise ValueError("Unknown customer or missing features")
                with lock: route = "candidate" if rng.random() < canary else "champion"
                model = candidate if route == "candidate" else champion
                p = probability(model, row)
                with lock:
                    stats[route] += 1; stats["seconds"] += time.perf_counter() - started
                self.respond(200, {"churn_probability":p, "prediction":int(p >= 0.5), "route":route, "version":model["version"]})
            except (ValueError, KeyError, TypeError, OverflowError) as exc:
                with lock: stats["errors"] += 1
                self.respond(400, {"error":str(exc)})
    return ThreadingHTTPServer((host,port),Handler)

def main():
    p=argparse.ArgumentParser(); p.add_argument("--model",required=True); p.add_argument("--candidate")
    p.add_argument("--feature-repo",help="Optional local Feast repository for customer_id requests")
    p.add_argument("--canary",type=float,default=0.0); p.add_argument("--port",type=int,default=8000)
    p.add_argument("--host",default="127.0.0.1"); a=p.parse_args()
    server=make_server(a.model,a.host,a.port,a.candidate,a.canary,a.feature_repo)
    print(f"Serving on http://{a.host}:{server.server_port}",flush=True)
    try: server.serve_forever()
    except KeyboardInterrupt: pass
    finally: server.server_close()
if __name__ == "__main__": main()
