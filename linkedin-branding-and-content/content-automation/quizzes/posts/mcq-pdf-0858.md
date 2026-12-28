---
date: 2029-06-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0858
---

Previous quiz answer — System Design · PDF #857
Topic: What are common system design interview scenarios?
Which design practice most directly reduces this contract risk?

D. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's System Design scenario quiz · PDF #858

Interview topic: Design a global-scale Kubernetes platform.

A platform has clusters in two regions, but both depend on one regional identity or deployment component. A failure in that region prevents recovery operations.

Which architecture review best exposes the remaining single point of failure?

A. Place copies in different regions but share every regional dependency without review.
B. Use only successful application pings as evidence of control-plane recovery.
C. Map the full dependency and recovery path across regions, then test failure-domain independence and failover.
D. Count clusters and assume every dependency is independent.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
