---
date: 2027-07-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0141
---

Previous quiz answer — Kubernetes · PDF #140
Topic: Explain startup probes.
Which change best separates the intended health signals?

B. Use liveness for local process health, readiness for serving eligibility, and startup probes for slow initialization where needed.

Why: Liveness failure can restart a container; readiness controls endpoint eligibility. Startup probes can delay liveness and readiness checking until initialization succeeds. Remote dependencies in liveness can create restart storms.

Practical takeaway: Simulate a dependency outage and verify that the application fails safely without unnecessary restarts.

Today's Kubernetes scenario quiz · PDF #141

Interview topic: What is persistent volume?

During a platform review, the team needs a cluster API representation of storage capacity available through a storage implementation.

Which component or service most directly matches this requirement?

A. Init container
B. PersistentVolumeClaim
C. PersistentVolume
D. Kustomize

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
