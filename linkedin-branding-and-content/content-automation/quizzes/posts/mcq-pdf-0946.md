---
date: 2033-05-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0946
---

Previous quiz answer — SRE & Engineering Judgement · PDF #945
Topic: Explain multi-region failover.
Which action most directly establishes recovery readiness?

A. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.

Why: Replication can copy unwanted changes and does not replace all backup needs. Recovery objectives guide architecture and exercises. Failover includes data, identity, dependencies, capacity, DNS or routing, and operator procedures.

Practical takeaway: Run a bounded recovery exercise and record the actual restoration point and elapsed recovery time.

Today's SRE & Engineering Judgement scenario quiz · PDF #946

Interview topic: Describe implementing DR architecture.

A service replicates data to another region, but nobody has tested restoring a deleted record or switching customer traffic after a regional outage.

Which action most directly establishes recovery readiness?

A. Assume replication is always a substitute for backup.
B. Count regions without validating traffic and data recovery.
C. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.
D. Treat an untested runbook as proof of a successful restore.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
