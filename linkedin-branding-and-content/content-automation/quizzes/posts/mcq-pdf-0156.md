---
date: 2028-04-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0156
---

Previous quiz answer — Kubernetes · PDF #155
Topic: What is Helm?
Which component or service most directly matches this requirement?

B. Helm

Why: Helm fits this requirement because its role is packaging and templating Kubernetes resources as versioned charts with configurable values. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: Render and review the resulting manifests before rollout.

Today's Kubernetes scenario quiz · PDF #156

Interview topic: Explain Helm charts.

A platform team wants to reject new workloads that violate a required policy before those objects are admitted.

Which design enforces that requirement at the Kubernetes API boundary?

A. Rely only on a chart README that developers may not read.
B. Use a validating admission policy or controller with clear rules, failure behavior and tested exceptions.
C. Use a mutating step and assume every resulting object is valid without validation.
D. Run a weekly report and treat it as a synchronous deployment gate.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
