---
date: 2027-07-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0157
---

Previous quiz answer — Kubernetes · PDF #156
Topic: Explain Helm charts.
Which design enforces that requirement at the Kubernetes API boundary?

B. Use a validating admission policy or controller with clear rules, failure behavior and tested exceptions.

Why: Templating and reconciliation help produce or manage resources, but admission validation decides whether a submitted object is accepted. Account for controller availability, policy rollout and break-glass procedures.

Practical takeaway: Test allowed and denied objects and the policy service’s failure behavior before enforcement.

Today's Kubernetes scenario quiz · PDF #157

Interview topic: What are CRDs?

During a platform review, the team needs extension of the Kubernetes API with a custom resource type.

Which component or service most directly matches this requirement?

A. PodDisruptionBudget
B. kube-state-metrics
C. CustomResourceDefinition
D. Operator

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
