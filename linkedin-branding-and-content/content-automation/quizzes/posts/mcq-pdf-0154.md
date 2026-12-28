---
date: 2027-07-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0154
---

Previous quiz answer — Kubernetes · PDF #153
Topic: What is Linkerd?
What should you check before replacing the networking plugin?

D. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's Kubernetes scenario quiz · PDF #154

Interview topic: Explain Envoy proxy.

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Assume Running means every pod is ready to receive traffic.
B. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.
C. Increase the HPA maximum without checking port configuration.
D. Change the CNI immediately without examining endpoints.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
