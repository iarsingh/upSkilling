---
date: 2028-06-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0181
---

Previous quiz answer — Kubernetes · PDF #180
Topic: Explain mutating webhooks.
Which design enforces that requirement at the Kubernetes API boundary?

D. Use a validating admission policy or controller with clear rules, failure behavior and tested exceptions.

Why: Templating and reconciliation help produce or manage resources, but admission validation decides whether a submitted object is accepted. Account for controller availability, policy rollout and break-glass procedures.

Practical takeaway: Test allowed and denied objects and the policy service’s failure behavior before enforcement.

Today's Kubernetes scenario quiz · PDF #181

Interview topic: What is validating webhook?

A platform team wants to reject new workloads that violate a required policy before those objects are admitted.

Which design enforces that requirement at the Kubernetes API boundary?

A. Rely only on a chart README that developers may not read.
B. Use a mutating step and assume every resulting object is valid without validation.
C. Use a validating admission policy or controller with clear rules, failure behavior and tested exceptions.
D. Run a weekly report and treat it as a synchronous deployment gate.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
