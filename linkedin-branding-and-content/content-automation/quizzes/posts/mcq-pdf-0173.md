---
date: 2028-05-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0173
---

Previous quiz answer — Kubernetes · PDF #172
Topic: Explain AKS.
What should drive the runtime decision?

C. Compare workload requirements, operational ownership, scaling behavior and isolation constraints before choosing a managed runtime or cluster.

Why: A container format does not determine the required hosting platform. Managed services trade infrastructure responsibility against platform constraints. Establish workload fit, resource limits, connectivity and operational requirements before adopting a runtime.

Practical takeaway: Test a representative workload on the candidate runtime, including startup, networking and failure behavior.

Today's Kubernetes scenario quiz · PDF #173

Interview topic: What is container runtime?

A node becomes unreachable while a Deployment still declares three replicas. Operators need to understand what restores the desired workload state.

Which explanation matches Kubernetes’ control model?

A. The scheduler directly serves all application traffic.
B. Each container independently rewrites the cluster’s desired state.
C. Updating a local YAML file always changes the running cluster without an API request.
D. Controllers observe API state and reconcile desired resources; node agents run assigned pods, while scheduling places eligible work.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
