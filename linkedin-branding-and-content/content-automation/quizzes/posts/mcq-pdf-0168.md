---
date: 2027-08-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0168
---

Previous quiz answer — Kubernetes · PDF #167
Topic: What is cordon and drain?
Which combination best supports that goal?

A. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.

Why: PDBs constrain supported voluntary evictions; they do not prevent involuntary failures. Resource requests affect scheduling, limits constrain usage, and available replacement capacity matters during a drain.

Practical takeaway: Run a controlled drain and verify replacement pods become ready without violating the service objective.

Today's Kubernetes scenario quiz · PDF #168

Interview topic: Explain cluster federation.

A platform has clusters in two regions, but both depend on one regional identity or deployment component. A failure in that region prevents recovery operations.

Which architecture review best exposes the remaining single point of failure?

A. Map the full dependency and recovery path across regions, then test failure-domain independence and failover.
B. Use only successful application pings as evidence of control-plane recovery.
C. Count clusters and assume every dependency is independent.
D. Place copies in different regions but share every regional dependency without review.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
