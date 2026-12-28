---
date: 2033-08-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0989
---

Previous quiz answer — SRE & Engineering Judgement · PDF #988
Topic: Describe scaling Kubernetes clusters.
What should the team evaluate before adding more capacity?

C. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.

Why: Horizontal capacity helps only when work can be distributed. Hot keys and indivisible operations can limit scale. Splitting a tenant may improve writes while increasing read fan-out or coordination cost.

Practical takeaway: Benchmark the hottest key or tenant, not just average throughput across the cluster.

Today's SRE & Engineering Judgement scenario quiz · PDF #989

Interview topic: Explain enterprise platform modernization.

A team plans to move a stateful service to a new platform in one cutover, with no reconciliation checks or route back if writes diverge.

Which plan better controls migration risk?

A. Move all traffic at once and compare only the homepage response.
B. Assume identical infrastructure names imply equivalent behavior.
C. Delete the old system before validating the new data path.
D. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
