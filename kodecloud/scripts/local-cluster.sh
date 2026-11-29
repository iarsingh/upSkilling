#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
command -v kind >/dev/null || { echo 'Install kind first: https://kind.sigs.k8s.io/docs/user/quick-start/'; exit 1; }
docker info >/dev/null
if ! kind get clusters | grep -qx kodecloud; then
  kind create cluster --name kodecloud --config infra/k8s/kind.yaml
fi
docker build -t kodecloud-mlops:local .
kind load docker-image kodecloud-mlops:local --name kodecloud
kubectl --context kind-kodecloud apply -f infra/k8s/deployment.yaml
kubectl --context kind-kodecloud -n kodecloud rollout status deployment/churn-api --timeout=180s
echo 'Ready: kubectl --context kind-kodecloud -n kodecloud port-forward svc/churn-api 8000:8000'
