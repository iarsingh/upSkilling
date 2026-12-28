---
date: 2028-11-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0248
---

Previous quiz answer — Containers · PDF #247
Topic: Explain health checks in Docker.
Which change best separates the intended health signals?

C. Use liveness for local process health, readiness for serving eligibility, and startup probes for slow initialization where needed.

Why: Liveness failure can restart a container; readiness controls endpoint eligibility. Startup probes can delay liveness and readiness checking until initialization succeeds. Remote dependencies in liveness can create restart storms.

Practical takeaway: Simulate a dependency outage and verify that the application fails safely without unnecessary restarts.

Today's Containers scenario quiz · PDF #248

Interview topic: What is Docker daemon?

A team packages an application and dependencies into a container, then assumes the container supplies its own independent kernel like a virtual machine.

Which correction is most accurate?

A. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.
B. Containerization removes the need for host patching.
C. Every container boots a separate guest kernel by definition.
D. Packaging an image alone guarantees a secure runtime configuration.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
