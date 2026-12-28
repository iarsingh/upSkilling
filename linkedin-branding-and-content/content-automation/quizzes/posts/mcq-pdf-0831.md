---
date: 2032-08-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0831
---

Previous quiz answer — System Design · PDF #830
Topic: Explain hexagonal architecture.
Which design practice most directly reduces this contract risk?

D. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's System Design scenario quiz · PDF #831

Interview topic: What is domain-driven design?

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.
B. Split the application into more services without clarifying boundaries.
C. Treat unchanged JSON field names as proof of unchanged semantics.
D. Let every consumer write directly into another service’s database.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
