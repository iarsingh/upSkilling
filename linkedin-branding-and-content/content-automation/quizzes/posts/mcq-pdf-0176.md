---
date: 2027-08-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0176
---

Previous quiz answer — Kubernetes · PDF #175
Topic: What is CRI-O?
Which explanation matches Kubernetes’ control model?

B. Controllers observe API state and reconcile desired resources; node agents run assigned pods, while scheduling places eligible work.

Why: Kubernetes uses API-mediated desired state and reconciliation loops. Scheduling, node execution and workload reconciliation are different responsibilities. Recovery also depends on available capacity, storage and health signals.

Practical takeaway: Inspect resource status and events to identify which control-loop responsibility is failing.

Today's Kubernetes scenario quiz · PDF #176

Interview topic: Explain pod security standards.

A compromised container runs as root, has broad Linux capabilities and can access the host runtime socket.

Which change most directly reduces the potential host impact?

A. Assume a separate process namespace alone prevents all host compromise.
B. Add application replicas without changing privileges.
C. Keep the runtime socket mounted but rename its path.
D. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
