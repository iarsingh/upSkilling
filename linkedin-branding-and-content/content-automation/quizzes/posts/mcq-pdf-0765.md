---
date: 2029-03-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0765
---

Previous quiz answer — System Design · PDF #764
Topic: Explain vertical scaling.
What should the team evaluate before adding more capacity?

B. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.

Why: Horizontal capacity helps only when work can be distributed. Hot keys and indivisible operations can limit scale. Splitting a tenant may improve writes while increasing read fan-out or coordination cost.

Practical takeaway: Benchmark the hottest key or tenant, not just average throughput across the cluster.

Today's System Design scenario quiz · PDF #765

Interview topic: What is high availability?

A service replicates data to another region, but nobody has tested restoring a deleted record or switching customer traffic after a regional outage.

Which action most directly establishes recovery readiness?

A. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.
B. Count regions without validating traffic and data recovery.
C. Assume replication is always a substitute for backup.
D. Treat an untested runbook as proof of a successful restore.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
