#!/usr/bin/env bash
# Local GitOps teaching loop: reconcile committed desired state from a checked-out Git repository.
# Pull/review commits yourself. This script never fetches or changes Git history.
set -euo pipefail
cd "$(dirname "$0")/.."
mode="${1:---once}"
[[ "$mode" == --once || "$mode" == --watch ]] || { echo 'Usage: bash scripts/reconcile.sh [--once|--watch]'; exit 1; }
# Fixed context prevents touching an unrelated/current cluster.
while true; do
  manifest="$(git ls-files --full-name -- infra/k8s/deployment.yaml)"
  [[ -n "$manifest" ]] || { echo 'Commit kodecloud sources in your Git repository before reconciliation.'; exit 1; }
  git show "HEAD:$manifest" | kubectl --context kind-kodecloud apply -f -
  kubectl --context kind-kodecloud -n kodecloud rollout status deployment/churn-api --timeout=180s
  [[ "$mode" == --watch ]] || break
  sleep 15
done
