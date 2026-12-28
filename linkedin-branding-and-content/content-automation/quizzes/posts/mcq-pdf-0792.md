---
date: 2029-04-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0792
---

Previous quiz answer — System Design · PDF #791
Topic: What is active-active setup?
Which action most directly establishes recovery readiness?

A. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.

Why: Replication can copy unwanted changes and does not replace all backup needs. Recovery objectives guide architecture and exercises. Failover includes data, identity, dependencies, capacity, DNS or routing, and operator procedures.

Practical takeaway: Run a bounded recovery exercise and record the actual restoration point and elapsed recovery time.

Today's System Design scenario quiz · PDF #792

Interview topic: Explain data partitioning.

A single tenant dominates one data partition while other partitions remain lightly loaded. Adding nodes does not remove the hot spot.

What should the team evaluate before adding more capacity?

A. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.
B. Change the partition key without evaluating ordering, joins or reads.
C. Assume total cluster capacity is the only meaningful bottleneck.
D. Add a node without checking whether the hot key can move or split.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
