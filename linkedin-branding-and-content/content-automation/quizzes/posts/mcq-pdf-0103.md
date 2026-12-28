---
date: 2027-12-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0103
---

Previous quiz answer — Kubernetes · PDF #102
Topic: Explain Kubernetes architecture.
Which explanation matches Kubernetes’ control model?

C. Controllers observe API state and reconcile desired resources; node agents run assigned pods, while scheduling places eligible work.

Why: Kubernetes uses API-mediated desired state and reconciliation loops. Scheduling, node execution and workload reconciliation are different responsibilities. Recovery also depends on available capacity, storage and health signals.

Practical takeaway: Inspect resource status and events to identify which control-loop responsibility is failing.

Today's Kubernetes scenario quiz · PDF #103

Interview topic: What is a pod?

During a platform review, the team needs one or more tightly coupled containers sharing a network namespace and declared storage volumes.

Which component or service most directly matches this requirement?

A. StatefulSet
B. Pod
C. Job
D. Deployment

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
