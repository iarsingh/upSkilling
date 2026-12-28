---
date: 2033-02-12
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0911
---

Previous quiz answer — SRE & Engineering Judgement · PDF #910
Topic: Describe a failed release.
Which measurement approach is strongest?

A. Assess delivery speed together with stability and recovery measures, using consistent definitions and context.

Why: Delivery measures answer different questions: speed, throughput, failure impact and recovery. Definitions and reporting windows must be clear. Metrics should guide improvement rather than incentivize gaming one number.

Practical takeaway: Pair the observed speed improvement with failure and recovery evidence before claiming a net improvement.

Today's SRE & Engineering Judgement scenario quiz · PDF #911

Interview topic: Explain disaster recovery testing.

A service replicates data to another region, but nobody has tested restoring a deleted record or switching customer traffic after a regional outage.

Which action most directly establishes recovery readiness?

A. Count regions without validating traffic and data recovery.
B. Treat an untested runbook as proof of a successful restore.
C. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.
D. Assume replication is always a substitute for backup.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
