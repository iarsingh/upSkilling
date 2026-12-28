---
date: 2028-02-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0133
---

Previous quiz answer — Kubernetes · PDF #132
Topic: Explain NodePort service.
What should you check before replacing the networking plugin?

D. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's Kubernetes scenario quiz · PDF #133

Interview topic: What is ClusterIP?

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Assume Running means every pod is ready to receive traffic.
B. Change the CNI immediately without examining endpoints.
C. Increase the HPA maximum without checking port configuration.
D. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
