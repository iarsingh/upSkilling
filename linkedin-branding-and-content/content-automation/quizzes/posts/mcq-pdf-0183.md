---
date: 2027-08-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0183
---

Previous quiz answer — Kubernetes · PDF #182
Topic: Explain API aggregation.
Which explanation matches Kubernetes’ control model?

A. Controllers observe API state and reconcile desired resources; node agents run assigned pods, while scheduling places eligible work.

Why: Kubernetes uses API-mediated desired state and reconciliation loops. Scheduling, node execution and workload reconciliation are different responsibilities. Recovery also depends on available capacity, storage and health signals.

Practical takeaway: Inspect resource status and events to identify which control-loop responsibility is failing.

Today's Kubernetes scenario quiz · PDF #183

Interview topic: What is kube-state-metrics?

During a platform review, the team needs metrics representing the state of Kubernetes API objects.

Which component or service most directly matches this requirement?

A. kube-state-metrics
B. kubeconfig
C. ReplicaSet
D. Pod

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
