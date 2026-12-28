---
date: 2029-05-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0812
---

Previous quiz answer — System Design · PDF #811
Topic: What is CQRS?
Which design practice most directly reduces this contract risk?

C. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's System Design scenario quiz · PDF #812

Interview topic: Explain stream processing.

A consumer writes a result successfully, then crashes before acknowledging the message. The broker delivers the same message again.

Which consumer design makes this failure safer?

A. Increase retry count without considering duplicate side effects.
B. Acknowledge before any durable work and accept silent data loss.
C. Use a durable operation identifier and idempotent processing or atomic deduplication around the side effect.
D. Assume every broker guarantees exactly-once external side effects by default.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
