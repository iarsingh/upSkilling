---
date: 2032-03-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0767
---

Previous quiz answer — System Design · PDF #766
Topic: Explain fault tolerance.
Which action most directly establishes recovery readiness?

A. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.

Why: Replication can copy unwanted changes and does not replace all backup needs. Recovery objectives guide architecture and exercises. Failover includes data, identity, dependencies, capacity, DNS or routing, and operator procedures.

Practical takeaway: Run a bounded recovery exercise and record the actual restoration point and elapsed recovery time.

Today's System Design scenario quiz · PDF #767

Interview topic: What is resiliency?

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Treat unchanged JSON field names as proof of unchanged semantics.
B. Let every consumer write directly into another service’s database.
C. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.
D. Split the application into more services without clarifying boundaries.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
