---
date: 2027-07-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0151
---

Previous quiz answer — Kubernetes · PDF #150
Topic: Explain kubeconfig.
Which component or service most directly matches this requirement?

D. kubeconfig

Why: kubeconfig fits this requirement because its role is client configuration identifying Kubernetes clusters, users and contexts. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: Check the selected context and protect credentials before running a mutation.

Today's Kubernetes scenario quiz · PDF #151

Interview topic: What is a service mesh?

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Assume Running means every pod is ready to receive traffic.
B. Change the CNI immediately without examining endpoints.
C. Increase the HPA maximum without checking port configuration.
D. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
