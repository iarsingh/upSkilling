# Local MLOps projects — KodeKloud-inspired curriculum

Seven focused projects and one customer churn capstone, based on the tools and skills
you supplied. This is an independent implementation, not official KodeKloud course material
or a claim about individual course days. All workloads run locally, without cloud accounts,
API keys, paid services, or downloaded datasets. Initial package/image/Argo installation
requires internet; subsequent Python experiments use deterministic synthetic data.

## Start here

Python 3.11–3.13, Git, and a terminal are required. Commands below run from this folder.

```bash
cd kodecloud
make setup
make test
make demo
make serve
```

If you are already inside kodecloud, skip `cd kodecloud`. On Windows, use WSL2 for the
shell, Make and local cluster instructions. Stop the API with Ctrl-C.
Test from a second terminal:

```bash
curl -X POST http://127.0.0.1:8000/predict -H 'Content-Type: application/json' -d '{"tenure":20,"monthly_spend":70,"support_calls":2}'
```

Install the real tools and run the full capstone:

```bash
.venv/bin/python -m pip install -r requirements-tools.txt
.venv/bin/python 08-capstone-churn-platform/run.py --full
```

Optional GPU trainer: install `requirements-gpu.txt`. Optional infrastructure:
Docker Engine/Desktop, Compose v2, kubectl and kind. Allow roughly 4 CPU cores and 8 GB
Docker memory for the cluster/observability exercises, more if running everything together.
No GPU is needed for the default path. Version pins cover direct Python dependencies;
`requirements-tested-macos-py313.lock.txt`, when present, records the verified environment in full.

## Projects

| Folder | What you build | Runtime |
|---|---|---|
| [01-data-versioning](01-data-versioning/README.md) | DVC local remote, corruption recovery and integrity check | Python + DVC + Git |
| [02-experiments-registry](02-experiments-registry/README.md) | Tuning, tracking and registered model versions | Python + MLflow/SQLite |
| [03-feature-store](03-feature-store/README.md) | Historical and online customer features | Python + Feast/Parquet/SQLite |
| [04-monitoring-drift](04-monitoring-drift/README.md) | Evidently reports and Grafana telemetry | Python; Docker for dashboards |
| [05-serving-canary](05-serving-canary/README.md) | Inference API, canary routing, containers and scaling | Python; Docker/kind optional |
| [06-pipeline-gitops](06-pipeline-gitops/README.md) | Retraining pipeline, Argo DAG and Git reconciliation | Python; kind/Argo optional |
| [07-gpu-training](07-gpu-training/README.md) | Neural-network training with CPU/CUDA/Apple MPS | Python + PyTorch |
| [08-capstone-churn-platform](08-capstone-churn-platform/README.md) | Drift-triggered churn retraining with gated promotion | Python; full tools optional |

Each folder has `run.py`, its own default artifact directory, and an exercise README.
Shared implementation lives in `mlops/` so validation and inference stay consistent.
Run a project via `.venv/bin/python FOLDER/run.py`; it can be launched from any directory.
README shell commands assume kodecloud is your working directory.
`make all-python` executes all non-GPU baseline Python paths.
After installing both optional requirement files, run every project:
```bash
.venv/bin/python scripts/run-all.py --full --gpu
```

## How the pieces connect

```mermaid
flowchart LR
  A[Synthetic customer data] --> B[Quality validation]
  B --> C[Train and tune]
  C --> D[Champion JSON model]
  B --> E[DVC local remote]
  B --> F[Feast offline and online features]
  C --> G[MLflow experiments and registry]
  H[Shifted labeled window] --> I[Drift report]
  I --> J[Candidate retraining]
  J --> K[Independent holdout gate]
  D --> K
  K --> L[Active model]
  L --> M[HTTP inference and canary]
  M --> N[Prometheus and Grafana]
```

DVC/Feast/MLflow/Evidently integrations are enabled in the full profile; core training,
mean-shift monitoring and serving also work with only the small base dependency set.
The diagram describes the learning workflow; infrastructure deployment is opt-in.

## Coverage of your 20 skills

| Skill | Projects |
|---|---|
| MLOps | All; 08 integrates the lifecycle |
| Data versioning | 01, 08 full |
| Experiment tracking | 02, 08 full |
| Model training | 02, 07, 08 |
| Containerization | 05, shared Dockerfile |
| Model serving | 05, 08 |
| Model monitoring | 04, 08 |
| Model registry | 02, 08 full |
| Hyperparameter tuning | 02, 08 |
| Data quality management | Shared validator, 01/04/08 |
| Feature store management | 03, 08 full |
| ML pipeline orchestration | 06, Argo workflow |
| Kubernetes model serving | 05, local kind |
| GPU training | 07, optional GPU with CPU fallback |
| Canary deployment | 05, application traffic routing |
| Data drift detection | 04, 08 |
| Automated model retraining | 06, 08 |
| GitOps | 06, committed-manifest reconciler |
| ML observability | 04, live metrics/dashboard |
| End-to-end MLOps | 08 plus optional infrastructure exercises |

Python, scikit-learn, PyTorch, Docker and Prometheus are implementation choices for these
projects, not additions to your list of confirmed official curriculum technologies.
The serving implementation uses the standard library; Feast/MLflow may install FastAPI transitively.
KServe and TensorFlow are not used.

## Local infrastructure

```bash
# API + Prometheus + Grafana (binds only loopback host ports)
docker compose -f infra/compose.yaml up --build -d
# Dedicated local Kubernetes cluster and service
bash scripts/local-cluster.sh
```

Start Docker first. If running Compose and a local Python API together, stop one or change
its port. Kubernetes access uses the explicit `kind-kodecloud` context throughout.
Project 06 documents installing Argo and submitting the DAG. Images/packages are downloaded
at setup; training data and runtime state remain local. To stop Compose:
`docker compose -f infra/compose.yaml down`. When finished with the dedicated cluster:
`kind delete cluster --name kodecloud` (this removes only that local cluster and its data).

## Implementation references

- [DVC local remotes](https://dvc.org/doc/command-reference/remote/add)
- [MLflow tracking](https://mlflow.org/docs/latest/tracking/)
- [Feast quickstart](https://docs.feast.dev/getting-started)
- [Evidently reports](https://docs.evidentlyai.com/)
- [kind image loading](https://kind.sigs.k8s.io/docs/user/quick-start/)
- [Argo local quickstart](https://argo-workflows.readthedocs.io/en/latest/quick-start/)

See [VALIDATION.md](VALIDATION.md) for what was actually executed on this machine.
