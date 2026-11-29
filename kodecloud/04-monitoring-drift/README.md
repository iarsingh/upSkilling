# Data quality, drift and observability

Install `requirements-tools.txt` first. Run from the `kodecloud` root:

```bash
.venv/bin/python 04-monitoring-drift/run.py
```

Generates a reference population and a current population with shifted monthly spend.
Exports an actual Evidently drift report plus a simple standardized-mean-shift baseline.
The baseline threshold is 0.5 reference standard deviations and drives the capstone trigger;
Evidently's statistical results are separate and may disagree with this baseline.
Data quality validation rejects missing columns, nulls, negative features, duplicate IDs,
nonfinite numbers, and invalid targets.

Inspect `artifacts/evidently.html`, `evidently.json`, and `drift.json`.
Open the HTML report using your file browser.

For Grafana and live service metrics:
```bash
docker compose -f infra/compose.yaml up --build -d
curl -X POST http://127.0.0.1:8000/predict -H 'Content-Type: application/json' -d '{"tenure":20,"monthly_spend":70,"support_calls":2}'
```
Visit http://127.0.0.1:3000, sign in as `learner` / `local-learning-only`, and open
**Kodecloud → Churn Model Observability**. Prometheus: http://127.0.0.1:9090.
The dashboard shows traffic, errors and latency; Evidently HTML shows drift.
Stop with `docker compose -f infra/compose.yaml down`.


Pass `--output /path/to/new/artifacts` to keep multiple independent runs.
