---
date: 2033-01-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0896
---

Previous quiz answer — SRE & Engineering Judgement · PDF #895
Topic: Explain a database bottleneck issue.
Which design review question is most important?

B. Identify each access pattern and required consistency, durability and recovery semantics before selecting the storage role.

Why: Transactional databases, caches and object stores have different interfaces and guarantees. Replication, backups and failover also solve different problems. Define the authoritative data source and recovery plan for each role.

Practical takeaway: Test cache loss and storage failover without losing the system-of-record data.

Today's SRE & Engineering Judgement scenario quiz · PDF #896

Interview topic: Describe an observability improvement project.

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Add more copies of the same CPU graph.
B. Assume that healthy hosts imply correct application responses.
C. Measure only whether the dashboard URL loads.
D. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
