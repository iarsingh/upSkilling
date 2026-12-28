---
date: 2028-06-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0182
---

Previous quiz answer — Kubernetes · PDF #181
Topic: What is validating webhook?
Which design enforces that requirement at the Kubernetes API boundary?

C. Use a validating admission policy or controller with clear rules, failure behavior and tested exceptions.

Why: Templating and reconciliation help produce or manage resources, but admission validation decides whether a submitted object is accepted. Account for controller availability, policy rollout and break-glass procedures.

Practical takeaway: Test allowed and denied objects and the policy service’s failure behavior before enforcement.

Today's Kubernetes scenario quiz · PDF #182

Interview topic: Explain API aggregation.

A node becomes unreachable while a Deployment still declares three replicas. Operators need to understand what restores the desired workload state.

Which explanation matches Kubernetes’ control model?

A. Controllers observe API state and reconcile desired resources; node agents run assigned pods, while scheduling places eligible work.
B. Updating a local YAML file always changes the running cluster without an API request.
C. Each container independently rewrites the cluster’s desired state.
D. The scheduler directly serves all application traffic.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
