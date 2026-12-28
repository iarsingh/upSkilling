---
date: 2029-08-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0904
---

Previous quiz answer — SRE & Engineering Judgement · PDF #903
Topic: Explain secret management implementation.
Which adjustment best reduces unnecessary access?

A. Use a dedicated identity and a narrowly scoped role and binding for the required resource operations.

Why: Namespaces organize resources but do not automatically provide every security boundary. Authorization is determined by identity and granted permissions. Separate sensitive credentials from ordinary configuration and restrict access to both as needed.

Practical takeaway: Exercise an allowed action and a forbidden action using the workload identity.

Today's SRE & Engineering Judgement scenario quiz · PDF #904

Interview topic: Describe cloud migration planning.

A team plans to move a stateful service to a new platform in one cutover, with no reconciliation checks or route back if writes diverge.

Which plan better controls migration risk?

A. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.
B. Move all traffic at once and compare only the homepage response.
C. Assume identical infrastructure names imply equivalent behavior.
D. Delete the old system before validating the new data path.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
