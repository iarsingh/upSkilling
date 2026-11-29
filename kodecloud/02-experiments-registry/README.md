# Experiments, tuning and model registry

Install `requirements-tools.txt` first. Run from the `kodecloud` root:

```bash
.venv/bin/python 02-experiments-registry/run.py
```

Trains four logistic-regression candidates with C = 0.01, 0.1, 1 and 10.
Selects on a validation split, refits on training data, then evaluates the untouched test split.
The scaler fits only on each training partition. MLflow logs the selected model, parameters,
metrics, trial artifact, data hash, and registers a real model version with a `candidate` alias.

Inspect `artifacts/trials.json`, `metrics.json`, `model.json`, and `registry.json`.

Start the UI from the kodecloud root:
```bash
.venv/bin/mlflow ui --backend-store-uri sqlite:///02-experiments-registry/artifacts/mlflow.db --host 127.0.0.1 --port 5000
```
Visit http://127.0.0.1:5000 and inspect the experiment and model registry.
Try changing the hyperparameter grid and compare validation versus test AUC.


Pass `--output /path/to/new/artifacts` to keep multiple independent runs.
