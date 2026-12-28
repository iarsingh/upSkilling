---
date: 2028-04-12
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0423
---

Previous quiz answer — Terraform & IaC · PDF #422
Topic: Explain multi-account IaC.
Which structure most directly limits accidental cross-environment changes?

B. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #423

Interview topic: What is multi-region deployment?

A service replicates data to another region, but nobody has tested restoring a deleted record or switching customer traffic after a regional outage.

Which action most directly establishes recovery readiness?

A. Count regions without validating traffic and data recovery.
B. Treat an untested runbook as proof of a successful restore.
C. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.
D. Assume replication is always a substitute for backup.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
