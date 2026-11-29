# Validation on 29 November 2026

Verified locally on macOS arm64 with Python 3.13.5, using the isolated `kodecloud/.venv`.

## Executed successfully

- `.venv/bin/python scripts/run-all.py --full --gpu` completed **all eight projects**.
- `.venv/bin/python -m unittest discover -s tests -v`: **4 tests passed**, including
  quality rejection cases, portable inference parity, drift/retraining/promotion,
  and live HTTP prediction, validation, metrics and champion/candidate routing.
- DVC pushed data and model artifacts to a local filesystem remote, stored two dataset
  versions, restored deliberately corrupted generated files, and checked exact bytes.
- MLflow logged models and metrics to SQLite and created actual registry versions.
- Feast materialized typed customer features into SQLite and retrieved online and
  point-in-time historical features from the local Parquet source.
- Evidently generated HTML and JSON drift reports using its real library.
- Full capstone retrieved Feast features for an active-model prediction and assigned
  MLflow's `champion` alias according to the holdout gate.
- PyTorch completed 100 epochs on **Apple MPS GPU** in the all-project run.
  An earlier sandboxed run also verified the CPU fallback.
- `.venv/bin/python -m pip check`: no broken requirements.
- `docker compose -f infra/compose.yaml config --quiet`: valid Compose configuration.
- All infrastructure YAML/JSON parsed; shell scripts passed `bash -n`.

## Recorded outcomes

| Measurement | Result |
|---|---:|
| Initial model test ROC AUC | 0.79955 |
| Initial model test accuracy | 0.716 |
| Selected regularization C | 1.0 |
| Monthly-spend standardized mean shift | 2.10213 |
| Drift threshold | 0.5 |
| Drift / retraining | Detected / triggered |
| Champion independent holdout AUC | 0.76692 |
| Candidate independent holdout AUC | 0.76494 |
| Candidate gate | Passed: ≥0.70 AUC, ≤0.01 regression |
| MPS initial → final training loss | 0.70877 → 0.53715 |

The candidate was slightly worse than the champion but passed the explicitly configured
0.01 non-inferiority tolerance. These are synthetic teaching results, not evidence of
performance on real customer data. Change the tolerance to 0 for strict non-regression.

Generated evidence is in each project's ignored `artifacts/` folder, especially
`08-capstone-churn-platform/artifacts/summary.json` and `promotion.json`.
The complete installed dependency snapshot is `requirements-tested-macos-py313.lock.txt`;
use the smaller direct requirement files for other operating systems.

## Runtime checks still needed

Docker's daemon was stopped and `kind` was not installed. Therefore the Docker image build,
running Compose/Grafana dashboards, Kubernetes rollout/scaling, Argo Workflow execution,
and GitOps cluster reconciliation were **not executed**. Their definitions and commands
are provided, with the dedicated `kind-kodecloud` context fixed in every cluster script.
Start Docker, install kind, then follow projects 04–06 to run these infrastructure layers.

No cloud resources were created, and no outer-workspace Git commits or pushes were made.
