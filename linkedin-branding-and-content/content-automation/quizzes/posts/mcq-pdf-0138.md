---
date: 2028-03-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0138
---

Previous quiz answer — Kubernetes · PDF #137
Topic: What is Cluster Autoscaler?
Which component or service most directly matches this requirement?

D. Cluster Autoscaler

Why: Cluster Autoscaler fits this requirement because its role is node-group capacity adjustment for eligible unschedulable pods within configured constraints. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: Inspect pending-pod reasons, quotas and node-group limits.

Today's Kubernetes scenario quiz · PDF #138

Interview topic: Explain liveness probes.

A liveness probe checks a shared database. During a brief database outage, every application container restarts and recovery becomes slower.

Which change best separates the intended health signals?

A. Increase restart frequency to repair the database.
B. Use liveness for local process health, readiness for serving eligibility, and startup probes for slow initialization where needed.
C. Remove all traffic gating and rely on process existence.
D. Make every probe depend on every remote service.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
