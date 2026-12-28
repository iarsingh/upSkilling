---
date: 2028-10-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0616
---

Previous quiz answer — GCP & Cloud · PDF #615
Topic: What is lift-and-shift?
Which plan better controls migration risk?

A. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.

Why: Migrations change more than hosting. Validate data, networking, identity, dependencies and operations. Some state changes cannot be simply rolled back; plan forward recovery and reconciliation where needed.

Practical takeaway: Define a measurable stop condition and rehearse a representative cutover before production.

Today's GCP & Cloud scenario quiz · PDF #616

Interview topic: Explain refactoring migration.

A team plans to move a stateful service to a new platform in one cutover, with no reconciliation checks or route back if writes diverge.

Which plan better controls migration risk?

A. Delete the old system before validating the new data path.
B. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.
C. Assume identical infrastructure names imply equivalent behavior.
D. Move all traffic at once and compare only the homepage response.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
