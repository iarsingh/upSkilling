---
date: 2027-06-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0116
---

Previous quiz answer — Kubernetes · PDF #115
Topic: What is kubelet?
Which component or service most directly matches this requirement?

C. kubelet

Why: kubelet fits this requirement because its role is a node agent that works to run and supervise assigned pods. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: Check node status, runtime connectivity and pod-level evidence.

Today's Kubernetes scenario quiz · PDF #116

Interview topic: Explain kube-proxy.

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Assume Running means every pod is ready to receive traffic.
B. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.
C. Change the CNI immediately without examining endpoints.
D. Increase the HPA maximum without checking port configuration.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
