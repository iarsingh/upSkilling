---
date: 2029-05-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0830
---

Previous quiz answer — System Design · PDF #829
Topic: What is anti-corruption layer?
Which design practice most directly reduces this contract risk?

A. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's System Design scenario quiz · PDF #830

Interview topic: Explain hexagonal architecture.

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Treat unchanged JSON field names as proof of unchanged semantics.
B. Split the application into more services without clarifying boundaries.
C. Let every consumer write directly into another service’s database.
D. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
