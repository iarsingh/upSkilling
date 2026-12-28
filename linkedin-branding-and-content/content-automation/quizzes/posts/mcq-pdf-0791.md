---
date: 2029-04-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0791
---

Previous quiz answer — System Design · PDF #790
Topic: Explain active-passive architecture.
Which action most directly establishes recovery readiness?

A. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.

Why: Replication can copy unwanted changes and does not replace all backup needs. Recovery objectives guide architecture and exercises. Failover includes data, identity, dependencies, capacity, DNS or routing, and operator procedures.

Practical takeaway: Run a bounded recovery exercise and record the actual restoration point and elapsed recovery time.

Today's System Design scenario quiz · PDF #791

Interview topic: What is active-active setup?

A service replicates data to another region, but nobody has tested restoring a deleted record or switching customer traffic after a regional outage.

Which action most directly establishes recovery readiness?

A. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.
B. Count regions without validating traffic and data recovery.
C. Assume replication is always a substitute for backup.
D. Treat an untested runbook as proof of a successful restore.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
