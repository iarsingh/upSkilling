---
date: 2028-02-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0131
---

Previous quiz answer — Kubernetes · PDF #130
Topic: Explain ingress.
What should you check before replacing the networking plugin?

C. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's Kubernetes scenario quiz · PDF #131

Interview topic: What is ingress controller?

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Increase the HPA maximum without checking port configuration.
B. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.
C. Change the CNI immediately without examining endpoints.
D. Assume Running means every pod is ready to receive traffic.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
