---
date: 2031-04-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0620
---

Previous quiz answer — GCP & Cloud · PDF #619
Topic: What is backup strategy?
Which action most directly establishes recovery readiness?

C. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.

Why: Replication can copy unwanted changes and does not replace all backup needs. Recovery objectives guide architecture and exercises. Failover includes data, identity, dependencies, capacity, DNS or routing, and operator procedures.

Practical takeaway: Run a bounded recovery exercise and record the actual restoration point and elapsed recovery time.

Today's GCP & Cloud scenario quiz · PDF #620

Interview topic: Explain RTO and RPO.

A service replicates data to another region, but nobody has tested restoring a deleted record or switching customer traffic after a regional outage.

Which action most directly establishes recovery readiness?

A. Count regions without validating traffic and data recovery.
B. Assume replication is always a substitute for backup.
C. Treat an untested runbook as proof of a successful restore.
D. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
