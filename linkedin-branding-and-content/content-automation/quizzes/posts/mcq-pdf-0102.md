---
date: 2027-05-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0102
---

Previous quiz answer — Kubernetes · PDF #101
Topic: What is Kubernetes?
Which explanation matches Kubernetes’ control model?

D. Controllers observe API state and reconcile desired resources; node agents run assigned pods, while scheduling places eligible work.

Why: Kubernetes uses API-mediated desired state and reconciliation loops. Scheduling, node execution and workload reconciliation are different responsibilities. Recovery also depends on available capacity, storage and health signals.

Practical takeaway: Inspect resource status and events to identify which control-loop responsibility is failing.

Today's Kubernetes scenario quiz · PDF #102

Interview topic: Explain Kubernetes architecture.

A node becomes unreachable while a Deployment still declares three replicas. Operators need to understand what restores the desired workload state.

Which explanation matches Kubernetes’ control model?

A. Updating a local YAML file always changes the running cluster without an API request.
B. The scheduler directly serves all application traffic.
C. Controllers observe API state and reconcile desired resources; node agents run assigned pods, while scheduling places eligible work.
D. Each container independently rewrites the cluster’s desired state.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
