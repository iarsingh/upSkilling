---
date: 2027-06-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0130
---

Previous quiz answer — Kubernetes · PDF #129
Topic: What is RoleBinding?
Which component or service most directly matches this requirement?

D. RoleBinding

Why: RoleBinding fits this requirement because its role is binding a role to subjects within a namespace scope. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: Test the effective permissions of the intended subject.

Today's Kubernetes scenario quiz · PDF #130

Interview topic: Explain ingress.

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Increase the HPA maximum without checking port configuration.
B. Assume Running means every pod is ready to receive traffic.
C. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.
D. Change the CNI immediately without examining endpoints.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
