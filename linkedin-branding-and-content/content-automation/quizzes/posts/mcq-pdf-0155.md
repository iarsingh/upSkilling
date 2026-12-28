---
date: 2027-07-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0155
---

Previous quiz answer — Kubernetes · PDF #154
Topic: Explain Envoy proxy.
What should you check before replacing the networking plugin?

B. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's Kubernetes scenario quiz · PDF #155

Interview topic: What is Helm?

During a platform review, the team needs packaging and templating Kubernetes resources as versioned charts with configurable values.

Which component or service most directly matches this requirement?

A. PodDisruptionBudget
B. Helm
C. Operator
D. Kustomize

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
