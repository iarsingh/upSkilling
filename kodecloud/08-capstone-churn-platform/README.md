# Capstone: local customer churn MLOps platform

Business scenario: a subscription company observes a shift in customer monthly spend.
Build and evaluate an initial churn classifier, monitor the new population, automatically
train a candidate when drift is detected, and retain or replace the active model using
an independent labeled holdout gate.

From the kodecloud root:
```bash
.venv/bin/python 08-capstone-churn-platform/run.py
```
With all four real Python tools installed:
```bash
.venv/bin/python 08-capstone-churn-platform/run.py --full
```
The full profile adds DVC local push/restore, MLflow tracking and registry versions,
Feast materialization and retrieval, and Evidently HTML/JSON reporting. All storage stays
on your local disk. The decision trigger is the documented mean-shift baseline, while
Evidently provides a separate statistical report. Data labels are synthetic and available
immediately; real systems must wait for trustworthy labels before evaluating retraining.

## Lifecycle

1. Generate seeded reference data and validate quality.
2. Tune four candidates without touching the test partition; train the champion.
3. Generate a shifted, independently seeded current labeled window.
4. Detect drift and export monitoring results.
5. Train a candidate on the current window when the drift threshold is crossed.
6. Evaluate champion and candidate on a third independent future holdout.
7. Promote only if candidate AUC ≥ 0.70 and regression against champion is ≤ 0.01.
8. Write `active-model.json` atomically as a complete file for the chosen model.

Serve the chosen model:
```bash
.venv/bin/python -m mlops.serve --model 08-capstone-churn-platform/artifacts/active-model.json
```
Test a canary before choosing production traffic:
```bash
.venv/bin/python -m mlops.serve --model 08-capstone-churn-platform/artifacts/champion/model.json --candidate 08-capstone-churn-platform/artifacts/candidate/model.json --canary 0.2
```
Only one process can use port 8000. Use `--port 8001` for another process.
The API loads a snapshot at startup; restart it after changing active-model.json.
Candidate promotion does not automatically deploy to Kubernetes.

## Evidence to inspect

- `reference.csv` / `current.csv`: distinct labeled populations.
- `champion/` / `candidate/`: weights, evaluation metrics, tuning trials and lineage hashes.
- `drift.json`: trigger threshold, scores, and decision.
- `promotion.json`: independent holdout scores and promotion/rejection reason.
- `summary.json`: combined run report.
- `active-model.json`: deployable selected model.
- Full profile: `data-versioning/`, `feature-store/`, shared `tracking/mlflow.db`,
  model-specific `registry.json`, `online-prediction.json`, plus `evidently.html` / `evidently.json`.

The full profile uses Feast online features to generate `online-prediction.json` with the
active model. Batch training uses validated generated data. Both models share one MLflow
registry, where the gate assigns the `champion` alias to the chosen version.

Serve by customer ID after running the full profile:
```bash
.venv/bin/python -m mlops.serve --model 08-capstone-churn-platform/artifacts/active-model.json --feature-repo 08-capstone-churn-platform/artifacts/feature-store
curl -X POST http://127.0.0.1:8000/predict -H 'Content-Type: application/json' -d '{"customer_id":0}'
```
Start the server in one terminal and run curl in another.

## Extend to a local platform

Follow projects 04, 05 and 06 for Grafana, Kubernetes scaling, Argo scheduling and GitOps.
These remain separate opt-in runtime layers. Compose runs its own API and dashboard stack;
Argo runs the baseline pipeline in Kubernetes. The GPU lab is a separate optional trainer.
No external model, registry, cloud endpoint or paid service is required.

## Acceptance checklist

- All quality and lifecycle tests pass (`make test`).
- Drift flag is true for the shifted population.
- Candidate training runs and promotion matches the declared gate.
- `/health`, `/predict` and `/metrics` respond locally.
- Full mode produces actual DVC, MLflow, Feast and Evidently artifacts.
- When Docker is running: dashboard loads, local deployment is ready, Argo completes.
