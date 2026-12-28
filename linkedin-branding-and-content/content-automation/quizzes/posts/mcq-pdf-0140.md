---
date: 2028-03-11
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0140
---

Previous quiz answer — Kubernetes · PDF #139
Topic: What are readiness probes?
Which change best separates the intended health signals?

C. Use liveness for local process health, readiness for serving eligibility, and startup probes for slow initialization where needed.

Why: Liveness failure can restart a container; readiness controls endpoint eligibility. Startup probes can delay liveness and readiness checking until initialization succeeds. Remote dependencies in liveness can create restart storms.

Practical takeaway: Simulate a dependency outage and verify that the application fails safely without unnecessary restarts.

Today's Kubernetes scenario quiz · PDF #140

Interview topic: Explain startup probes.

A liveness probe checks a shared database. During a brief database outage, every application container restarts and recovery becomes slower.

Which change best separates the intended health signals?

A. Increase restart frequency to repair the database.
B. Use liveness for local process health, readiness for serving eligibility, and startup probes for slow initialization where needed.
C. Remove all traffic gating and rely on process existence.
D. Make every probe depend on every remote service.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
