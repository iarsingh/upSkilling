---
date: 2032-04-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0777
---

Previous quiz answer — System Design · PDF #776
Topic: Explain event-driven architecture.
Which consumer design makes this failure safer?

B. Use a durable operation identifier and idempotent processing or atomic deduplication around the side effect.

Why: Many delivery configurations allow duplicates. Broker delivery guarantees do not automatically cover an external database or vendor API. Align acknowledgment, retry and deduplication with the actual side-effect boundary.

Practical takeaway: Test a crash after the side effect but before acknowledgment and verify there is no duplicate business action.

Today's System Design scenario quiz · PDF #777

Interview topic: What is microservices architecture?

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Let every consumer write directly into another service’s database.
B. Split the application into more services without clarifying boundaries.
C. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.
D. Treat unchanged JSON field names as proof of unchanged semantics.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
