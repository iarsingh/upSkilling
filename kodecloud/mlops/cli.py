import argparse
import json
from pathlib import Path
import pandas as pd
from sklearn.metrics import roc_auc_score
from .core import FEATURES, generate, validate, save, train, monitor, predict

ROOT=Path(__file__).resolve().parents[1]
PROJECTS={
 "data":"01-data-versioning", "experiments":"02-experiments-registry",
 "features":"03-feature-store", "monitor":"04-monitoring-drift",
 "serving":"05-serving-canary", "pipeline":"06-pipeline-gitops",
 "gpu":"07-gpu-training", "capstone":"08-capstone-churn-platform"}

def pipeline(output, full=False):
    out=Path(output); out.mkdir(parents=True,exist_ok=True)
    reference=generate(); validate(reference); reference.to_csv(out/"reference.csv",index=False)
    champion,metrics=train(reference,out/"champion",mlflow_enabled=full,tracking_dir=out/"tracking")
    current=generate(seed=43,shift=35); validate(current); current.to_csv(out/"current.csv",index=False)
    report=monitor(reference,current,out,use_evidently=full)
    promotion={"retrained":False,"promoted":False,"reason":"No drift"}
    if report["drift_detected"]:
        # New labeled training window is distinct from the future evaluation window.
        candidate,candidate_metrics=train(current,out/"candidate",mlflow_enabled=full,tracking_dir=out/"tracking")
        holdout=generate(seed=999,shift=35)
        champion_auc=float(roc_auc_score(holdout.churn,predict(champion,holdout.to_dict("records"))))
        candidate_auc=float(roc_auc_score(holdout.churn,predict(candidate,holdout.to_dict("records"))))
        passed=candidate_auc >= 0.7 and candidate_auc >= champion_auc - 0.01
        promotion={"retrained":True,"promoted":bool(passed),"champion_holdout_auc":champion_auc,
                   "candidate_holdout_auc":candidate_auc,"minimum_auc":0.7,"max_regression":0.01,
                   "reason":"Passed holdout gate" if passed else "Rejected by holdout gate"}
        save(out/"active-model.json",candidate if passed else champion)
    else: save(out/"active-model.json",champion)
    if full:
        from .dvc_lab import run as dvc_run
        from .feature_store import run as feast_run
        dvc_run(out/"data-versioning")
        online = feast_run(reference,out/"feature-store")
        active = json.loads((out/"active-model.json").read_text())
        row = {feature: online[feature][0] for feature in FEATURES}
        save(out/"online-prediction.json", {"customer_id":0,"features":row,
            "churn_probability":predict(active,[row])[0],"model_version":active["version"]})
        import mlflow
        selected = "candidate" if promotion["promoted"] else "champion"
        registered = json.loads((out/selected/"registry.json").read_text())
        mlflow.MlflowClient().set_registered_model_alias("kodecloud-churn","champion",registered["version"])
    save(out/"promotion.json",promotion)
    save(out/"summary.json",{"mode":"full-tools" if full else "python-baseline", "initial_metrics":metrics,
         "drift":report,"promotion":promotion})
    return promotion

def main():
    parser=argparse.ArgumentParser(description="Local KodeKloud-inspired MLOps labs")
    parser.add_argument("project",choices=PROJECTS); parser.add_argument("--output",type=Path)
    parser.add_argument("--full",action="store_true",help="Use DVC, MLflow, Feast and Evidently in capstone")
    parser.add_argument("--mlflow",action="store_true"); parser.add_argument("--evidently",action="store_true")
    parser.add_argument("--require-gpu",action="store_true")
    args=parser.parse_args(); out=args.output or ROOT/PROJECTS[args.project]/"artifacts"
    out.mkdir(parents=True,exist_ok=True); data=generate()
    if args.project=="data":
        from .dvc_lab import run
        run(out)
    elif args.project=="features":
        from .feature_store import run
        run(data,out)
    elif args.project=="monitor":
        train(data,out/"champion"); monitor(data,generate(seed=43,shift=35),out,args.evidently)
    elif args.project=="gpu":
        from .gpu import run
        run(out,args.require_gpu)
    elif args.project in ("pipeline","capstone"): pipeline(out,args.full)
    else: train(data,out,mlflow_enabled=args.mlflow)
    print(json.dumps({"project":args.project,"artifacts":str(out.resolve()),"status":"complete"}))
if __name__=="__main__": main()
