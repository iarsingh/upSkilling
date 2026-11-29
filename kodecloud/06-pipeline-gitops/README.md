# Argo pipelines and GitOps reconciliation

Install `requirements.txt` first. Run from the `kodecloud` root:

```bash
.venv/bin/python 06-pipeline-gitops/run.py
```

Runs the local train → monitor → retrain → holdout gate pipeline without a cluster.
Inspect `artifacts/summary.json` and `promotion.json` for decisions and lineage.
The same Python pipeline runs as a real Argo Workflow on a local kind cluster.

First run `bash scripts/local-cluster.sh`. Install Argo's lab quickstart into that dedicated cluster:
```bash
kubectl --context kind-kodecloud create namespace argo --dry-run=client -o yaml | kubectl --context kind-kodecloud apply -f -
kubectl --context kind-kodecloud apply --server-side -n argo -f https://github.com/argoproj/argo-workflows/releases/download/v3.6.7/quick-start-minimal.yaml
kubectl --context kind-kodecloud -n argo rollout status deployment/workflow-controller --timeout=180s
kubectl --context kind-kodecloud apply -f infra/k8s/argo-rbac.yaml
kubectl --context kind-kodecloud create -f infra/k8s/workflow.yaml
kubectl --context kind-kodecloud -n argo get workflows
```
Get the generated workflow name from the output, then:
```bash
kubectl --context kind-kodecloud -n argo wait --for=condition=Completed workflow/WORKFLOW_NAME --timeout=300s
kubectl --context kind-kodecloud -n argo logs -l workflows.argoproj.io/workflow=WORKFLOW_NAME --all-containers=true
```
The shared PVC keeps outputs between Argo tasks. The validation task verifies that retraining
ran and an active model exists; a rejected candidate retains the champion. Argo runs the
Python baseline, not the optional full-tool profile. A default storage class is required (kind supplies one).

GitOps exercise: commit the kodecloud sources in your existing Git repository when ready.
The reconciler reads **HEAD's** deployment manifest, applies it to the fixed kind-kodecloud
context, and waits for rollout. It never pulls remote code or modifies your Git history.
```bash
bash scripts/reconcile.sh --once
bash scripts/reconcile.sh --watch
```
Change replica count in the manifest, commit, and observe reconciliation. Roll back with a
Git revert of your own change. This small teaching reconciler is not Argo CD; Argo Workflows
and GitOps reconciliation serve different purposes.


Pass `--output /path/to/new/artifacts` to keep multiple independent runs.
