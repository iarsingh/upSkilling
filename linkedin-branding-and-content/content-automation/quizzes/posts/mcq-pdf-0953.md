---
date: 2029-09-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0953
---

Previous quiz answer — SRE & Engineering Judgement · PDF #952
Topic: Describe a feature store implementation.
Which change most directly addresses this risk?

C. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Why: Training-serving skew can come from different transformations, time windows or data availability. A shared definition helps, but teams must also test point-in-time correctness, schema contracts and freshness.

Practical takeaway: Replay representative requests and compare the exact feature values used during training and serving.

Today's SRE & Engineering Judgement scenario quiz · PDF #953

Interview topic: Explain an enterprise DevOps transformation.

A team plans to move a stateful service to a new platform in one cutover, with no reconciliation checks or route back if writes diverge.

Which plan better controls migration risk?

A. Move all traffic at once and compare only the homepage response.
B. Delete the old system before validating the new data path.
C. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.
D. Assume identical infrastructure names imply equivalent behavior.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
