---
date: 2027-10-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0247
---

Previous quiz answer — Containers · PDF #246
Topic: What is sidecar logging?
Which explanation should guide the first network check?

C. Loopback refers to the container’s network namespace in the usual isolated setup; verify service addressing, network attachment and published ports.

Why: Network namespaces can have distinct interfaces, loopback and routes. Bridge, host and overlay networking have different semantics. Inspect the actual network configuration and test each hop; avoid changing unrelated settings.

Practical takeaway: Capture the failing destination, resolved address and listening port before modifying network configuration.

Today's Containers scenario quiz · PDF #247

Interview topic: Explain health checks in Docker.

A liveness probe checks a shared database. During a brief database outage, every application container restarts and recovery becomes slower.

Which change best separates the intended health signals?

A. Increase restart frequency to repair the database.
B. Make every probe depend on every remote service.
C. Use liveness for local process health, readiness for serving eligibility, and startup probes for slow initialization where needed.
D. Remove all traffic gating and rely on process existence.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
