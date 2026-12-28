---
date: 2028-07-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0196
---

Previous quiz answer — Kubernetes · PDF #195
Topic: What is pod networking?
What should you check before replacing the networking plugin?

A. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's Kubernetes scenario quiz · PDF #196

Interview topic: Explain overlay networks.

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.
B. Increase the HPA maximum without checking port configuration.
C. Assume Running means every pod is ready to receive traffic.
D. Change the CNI immediately without examining endpoints.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
