---
date: 2027-07-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0139
---

Previous quiz answer — Kubernetes · PDF #138
Topic: Explain liveness probes.
Which change best separates the intended health signals?

B. Use liveness for local process health, readiness for serving eligibility, and startup probes for slow initialization where needed.

Why: Liveness failure can restart a container; readiness controls endpoint eligibility. Startup probes can delay liveness and readiness checking until initialization succeeds. Remote dependencies in liveness can create restart storms.

Practical takeaway: Simulate a dependency outage and verify that the application fails safely without unnecessary restarts.

Today's Kubernetes scenario quiz · PDF #139

Interview topic: What are readiness probes?

A liveness probe checks a shared database. During a brief database outage, every application container restarts and recovery becomes slower.

Which change best separates the intended health signals?

A. Make every probe depend on every remote service.
B. Increase restart frequency to repair the database.
C. Use liveness for local process health, readiness for serving eligibility, and startup probes for slow initialization where needed.
D. Remove all traffic gating and rely on process existence.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
