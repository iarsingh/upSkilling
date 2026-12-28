---
date: 2027-08-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0174
---

Previous quiz answer — Kubernetes · PDF #173
Topic: What is container runtime?
Which explanation matches Kubernetes’ control model?

D. Controllers observe API state and reconcile desired resources; node agents run assigned pods, while scheduling places eligible work.

Why: Kubernetes uses API-mediated desired state and reconciliation loops. Scheduling, node execution and workload reconciliation are different responsibilities. Recovery also depends on available capacity, storage and health signals.

Practical takeaway: Inspect resource status and events to identify which control-loop responsibility is failing.

Today's Kubernetes scenario quiz · PDF #174

Interview topic: Explain containerd.

A node becomes unreachable while a Deployment still declares three replicas. Operators need to understand what restores the desired workload state.

Which explanation matches Kubernetes’ control model?

A. The scheduler directly serves all application traffic.
B. Each container independently rewrites the cluster’s desired state.
C. Updating a local YAML file always changes the running cluster without an API request.
D. Controllers observe API state and reconcile desired resources; node agents run assigned pods, while scheduling places eligible work.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
