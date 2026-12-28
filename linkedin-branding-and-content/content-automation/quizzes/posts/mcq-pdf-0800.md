---
date: 2032-05-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0800
---

Previous quiz answer — System Design · PDF #799
Topic: What is idempotency?
Which server-side behavior prevents a duplicate business action?

B. Atomically associate a scoped operation key with the action and durable result, and reuse that result for a valid retry.

Why: Idempotency needs a well-defined operation boundary and durable coordination. A lock alone does not establish whether a previous action committed. Define behavior for concurrent duplicates, changed payloads and expired records.

Practical takeaway: Test two concurrent requests with the same key and a crash immediately after the side effect.

Today's System Design scenario quiz · PDF #800

Interview topic: Explain API versioning.

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Treat unchanged JSON field names as proof of unchanged semantics.
B. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.
C. Let every consumer write directly into another service’s database.
D. Split the application into more services without clarifying boundaries.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
