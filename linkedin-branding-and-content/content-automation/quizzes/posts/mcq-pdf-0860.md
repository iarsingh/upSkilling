---
date: 2032-10-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0860
---

Previous quiz answer — System Design · PDF #859
Topic: Design an enterprise MLOps platform.
Which change most directly makes the release reproducible and traceable?

A. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's System Design scenario quiz · PDF #860

Interview topic: Design a highly available SaaS application.

A platform has clusters in two regions, but both depend on one regional identity or deployment component. A failure in that region prevents recovery operations.

Which architecture review best exposes the remaining single point of failure?

A. Place copies in different regions but share every regional dependency without review.
B. Count clusters and assume every dependency is independent.
C. Use only successful application pings as evidence of control-plane recovery.
D. Map the full dependency and recovery path across regions, then test failure-domain independence and failover.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
