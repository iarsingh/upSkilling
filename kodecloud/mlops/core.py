"""Deterministic data, validation, training, portable inference and drift checks."""
import hashlib
import json
import math
import random
import os
import tempfile
from pathlib import Path

# Keep these teaching workloads local and opt out of optional vendor telemetry.
os.environ.setdefault("DO_NOT_TRACK", "1")
os.environ.setdefault("MLFLOW_DISABLE_TELEMETRY", "true")
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

FEATURES = ["tenure", "monthly_spend", "support_calls"]

def save(path, value):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(value, indent=2, allow_nan=False) + "\n"
    fd, temporary = tempfile.mkstemp(dir=path.parent, prefix=".writing-")
    try:
        with os.fdopen(fd, "w") as handle:
            handle.write(payload)
        os.replace(temporary, path)
    finally:
        if os.path.exists(temporary): os.unlink(temporary)

def generate(seed=42, rows=1000, shift=0.0):
    rng = random.Random(seed)
    records = []
    for i in range(rows):
        tenure = max(0.1, rng.gauss(24, 10))
        spend = max(5, rng.gauss(65 + shift, 16))
        calls = max(0, round(rng.gauss(2, 1.5)))
        logit = -0.085 * tenure + 0.025 * spend + 0.6 * calls - 1.1
        churn = int(rng.random() < 1 / (1 + math.exp(-logit)))
        records.append([i, tenure, spend, calls, churn])
    return pd.DataFrame(records, columns=["customer_id", *FEATURES, "churn"])

def validate(df):
    required = ["customer_id", *FEATURES, "churn"]
    if not set(required).issubset(df.columns):
        raise ValueError("Missing required columns")
    if len(df) < 30 or df[required].isna().any().any():
        raise ValueError("Need at least 30 rows and no null values")
    values = df[required].to_numpy(dtype=float)
    if not np.isfinite(values).all():
        raise ValueError("All numeric values must be finite")
    if df.customer_id.duplicated().any():
        raise ValueError("Duplicate customer IDs")
    if (df[FEATURES] < 0).any().any():
        raise ValueError("Features must be non-negative")
    if set(df.churn.unique()) != {0, 1} or df.churn.value_counts().min() < 5:
        raise ValueError("Target must contain at least five examples of each binary class")
    return {"rows": len(df), "nulls": 0, "unique_customers": int(df.customer_id.nunique())}

def fingerprint(df):
    return hashlib.sha256(df.to_csv(index=False).encode()).hexdigest()

def predict(model, rows):
    matrix = np.array([[float(row[f]) for f in FEATURES] for row in rows])
    if not np.isfinite(matrix).all() or (matrix < 0).any():
        raise ValueError("Features must be finite and non-negative")
    z = (matrix - np.array(model["mean"])) / np.array(model["scale"])
    logits = np.clip(z @ np.array(model["coef"]) + model["intercept"], -700, 700)
    return (1 / (1 + np.exp(-logits))).tolist()

def train(df, output, seed=42, mlflow_enabled=False, tracking_dir=None):
    validate(df)
    out = Path(output); out.mkdir(parents=True, exist_ok=True)
    x_train, x_test, y_train, y_test = train_test_split(
        df[FEATURES], df.churn, test_size=0.25, stratify=df.churn, random_state=seed)
    # Hyperparameter selection uses validation data; final test is untouched until selection.
    x_fit, x_val, y_fit, y_val = train_test_split(
        x_train, y_train, test_size=0.25, stratify=y_train, random_state=seed)
    scaler = StandardScaler().fit(x_fit)
    trials = []
    for c in [0.01, 0.1, 1.0, 10.0]:
        estimator = LogisticRegression(C=c, random_state=seed).fit(scaler.transform(x_fit), y_fit)
        auc = roc_auc_score(y_val, estimator.predict_proba(scaler.transform(x_val))[:, 1])
        trials.append({"C": c, "validation_auc": float(auc)})
    best = max(trials, key=lambda t: t["validation_auc"])
    scaler = StandardScaler().fit(x_train)
    estimator = LogisticRegression(C=best["C"], random_state=seed).fit(scaler.transform(x_train), y_train)
    probs = estimator.predict_proba(scaler.transform(x_test))[:, 1]
    metrics = {"test_auc": float(roc_auc_score(y_test, probs)),
               "test_accuracy": float(accuracy_score(y_test, probs >= 0.5)),
               "best_C": best["C"], "data_sha256": fingerprint(df)}
    model = {"features": FEATURES, "mean": scaler.mean_.tolist(), "scale": scaler.scale_.tolist(),
             "coef": estimator.coef_[0].tolist(), "intercept": float(estimator.intercept_[0]),
             "version": fingerprint(df)[:12]}
    save(out / "model.json", model); save(out / "metrics.json", metrics); save(out / "trials.json", trials)
    if mlflow_enabled:
        import mlflow
        from mlflow.models import infer_signature
        from sklearn.pipeline import Pipeline
        tracking = Path(tracking_dir or out).resolve()
        tracking.mkdir(parents=True, exist_ok=True)
        mlflow.set_tracking_uri("sqlite:///" + str(tracking / "mlflow.db"))
        client = mlflow.MlflowClient()
        if client.get_experiment_by_name("kodecloud-churn") is None:
            client.create_experiment("kodecloud-churn", artifact_location=(tracking / "mlartifacts").as_uri())
        mlflow.set_experiment("kodecloud-churn")
        with mlflow.start_run() as run:
            mlflow.log_params({"C": best["C"], "seed": seed, "data_sha256": fingerprint(df)})
            mlflow.log_metrics({k: v for k, v in metrics.items() if isinstance(v, (int, float))})
            mlflow.log_artifact(str(out / "trials.json"))
            pipeline = Pipeline([("scale", scaler), ("model", estimator)])
            info = mlflow.sklearn.log_model(pipeline, name="churn", input_example=x_train.head(3),
                signature=infer_signature(x_train, pipeline.predict(x_train)))
            version = mlflow.register_model(info.model_uri, "kodecloud-churn")
            mlflow.MlflowClient().set_registered_model_alias("kodecloud-churn", "candidate", version.version)
            save(out / "registry.json", {"run_id": run.info.run_id, "version": version.version,
                "model_uri": info.model_uri, "alias": "candidate"})
    return model, metrics

def drift(reference, current, threshold=0.5):
    # Transparent baseline: standardized mean shift, not Evidently's statistical test.
    scores = {f: abs(float(current[f].mean() - reference[f].mean())) /
              max(float(reference[f].std()), 1e-9) for f in FEATURES}
    return {"method": "standardized_mean_shift", "threshold": threshold,
            "scores": scores, "drift_detected": any(v > threshold for v in scores.values())}

def monitor(reference, current, output, use_evidently=False):
    result = drift(reference, current)
    save(Path(output) / "drift.json", result)
    if use_evidently:
        from evidently import Report
        from evidently.presets import DataDriftPreset
        snapshot = Report([DataDriftPreset()]).run(
            reference_data=reference[FEATURES], current_data=current[FEATURES])
        snapshot.save_html(str(Path(output) / "evidently.html"))
        snapshot.save_json(str(Path(output) / "evidently.json"))
    return result
