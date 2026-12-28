---
date: 2032-10-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0856
---

Previous quiz answer — System Design · PDF #855
Topic: What is immutable deployment?
Which rollout control best limits customer impact?

C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's System Design scenario quiz · PDF #856

Interview topic: Explain cloud-native patterns.

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.
B. Split the application into more services without clarifying boundaries.
C. Treat unchanged JSON field names as proof of unchanged semantics.
D. Let every consumer write directly into another service’s database.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
