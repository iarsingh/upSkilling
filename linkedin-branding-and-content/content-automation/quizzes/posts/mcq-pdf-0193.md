---
date: 2027-08-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0193
---

Previous quiz answer — Kubernetes · PDF #192
Topic: Explain Kubernetes audit logs.
Which evidence should you collect first?

D. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Why: Crash loops can come from configuration errors, application exits, failed probes or resource exhaustion. Previous logs and termination status distinguish these causes. Use debug access narrowly and preserve useful evidence.

Practical takeaway: Record the deployment revision and exact exit reason so the fix addresses the observed failure.

Today's Kubernetes scenario quiz · PDF #193

Interview topic: What is service discovery?

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Change the CNI immediately without examining endpoints.
B. Assume Running means every pod is ready to receive traffic.
C. Increase the HPA maximum without checking port configuration.
D. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
