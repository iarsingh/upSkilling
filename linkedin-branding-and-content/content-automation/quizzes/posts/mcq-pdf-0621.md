---
date: 2028-10-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0621
---

Previous quiz answer — GCP & Cloud · PDF #620
Topic: Explain RTO and RPO.
Which action most directly establishes recovery readiness?

D. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.

Why: Replication can copy unwanted changes and does not replace all backup needs. Recovery objectives guide architecture and exercises. Failover includes data, identity, dependencies, capacity, DNS or routing, and operator procedures.

Practical takeaway: Run a bounded recovery exercise and record the actual restoration point and elapsed recovery time.

Today's GCP & Cloud scenario quiz · PDF #621

Interview topic: What is cloud-native design?

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Split the application into more services without clarifying boundaries.
B. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.
C. Let every consumer write directly into another service’s database.
D. Treat unchanged JSON field names as proof of unchanged semantics.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
