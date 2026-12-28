---
date: 2032-05-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0788
---

Previous quiz answer — System Design · PDF #787
Topic: What is edge computing?
Which layered response best protects the service?

B. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.

Why: Load balancing distributes traffic; filtering, caching, throttling and authorization have different purposes. Apply controls at appropriate boundaries and verify that they do not block legitimate traffic or expose private responses.

Practical takeaway: Monitor accepted and rejected traffic by relevant dimensions and retain a safe rollback for overly broad rules.

Today's System Design scenario quiz · PDF #788

Interview topic: Explain multi-region architecture.

A service replicates data to another region, but nobody has tested restoring a deleted record or switching customer traffic after a regional outage.

Which action most directly establishes recovery readiness?

A. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.
B. Treat an untested runbook as proof of a successful restore.
C. Assume replication is always a substitute for backup.
D. Count regions without validating traffic and data recovery.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
