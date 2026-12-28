---
date: 2032-06-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0809
---

Previous quiz answer — System Design · PDF #808
Topic: Explain tenant isolation.
Which change is necessary to enforce the intended isolation?

C. Derive or validate tenant scope from trusted identity and enforce it on every relevant data and tool operation.

Why: Tenant isolation requires consistent authorization and data scoping. It must cover queries, caches, background jobs and administrative paths. Separate infrastructure may help, but does not by itself repair application authorization errors.

Practical takeaway: Test cross-tenant reads and writes, including cache hits and background processing.

Today's System Design scenario quiz · PDF #809

Interview topic: What is cloud-native architecture?

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Let every consumer write directly into another service’s database.
B. Treat unchanged JSON field names as proof of unchanged semantics.
C. Split the application into more services without clarifying boundaries.
D. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
