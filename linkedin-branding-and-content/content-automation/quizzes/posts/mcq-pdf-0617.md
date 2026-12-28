---
date: 2028-10-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0617
---

Previous quiz answer — GCP & Cloud · PDF #616
Topic: Explain refactoring migration.
Which plan better controls migration risk?

B. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.

Why: Migrations change more than hosting. Validate data, networking, identity, dependencies and operations. Some state changes cannot be simply rolled back; plan forward recovery and reconciliation where needed.

Practical takeaway: Define a measurable stop condition and rehearse a representative cutover before production.

Today's GCP & Cloud scenario quiz · PDF #617

Interview topic: What is active-active architecture?

A service replicates data to another region, but nobody has tested restoring a deleted record or switching customer traffic after a regional outage.

Which action most directly establishes recovery readiness?

A. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.
B. Count regions without validating traffic and data recovery.
C. Assume replication is always a substitute for backup.
D. Treat an untested runbook as proof of a successful restore.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
