---
date: 2032-12-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0880
---

Previous quiz answer — SRE & Engineering Judgement · PDF #879
Topic: Explain a rollback strategy you used.
Which rollout control best limits customer impact?

D. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's SRE & Engineering Judgement scenario quiz · PDF #880

Interview topic: Describe a migration project.

A team plans to move a stateful service to a new platform in one cutover, with no reconciliation checks or route back if writes diverge.

Which plan better controls migration risk?

A. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.
B. Assume identical infrastructure names imply equivalent behavior.
C. Delete the old system before validating the new data path.
D. Move all traffic at once and compare only the homepage response.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
