---
date: 2029-09-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0945
---

Previous quiz answer — SRE & Engineering Judgement · PDF #944
Topic: Describe etcd corruption recovery.
What is the safe expectation for new committed writes?

D. A single remaining member cannot form a majority; restore quorum or follow a documented recovery process.

Why: Majority-based consensus avoids conflicting committed histories by requiring a quorum. Availability can be lost when a majority is unavailable. Protect snapshots and follow a tested recovery process rather than making independent writable replicas.

Practical takeaway: Test quorum-loss recovery in an isolated environment and verify snapshot consistency.

Today's SRE & Engineering Judgement scenario quiz · PDF #945

Interview topic: Explain multi-region failover.

A service replicates data to another region, but nobody has tested restoring a deleted record or switching customer traffic after a regional outage.

Which action most directly establishes recovery readiness?

A. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.
B. Treat an untested runbook as proof of a successful restore.
C. Count regions without validating traffic and data recovery.
D. Assume replication is always a substitute for backup.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
