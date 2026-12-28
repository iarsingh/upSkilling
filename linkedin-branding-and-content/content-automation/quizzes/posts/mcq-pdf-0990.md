---
date: 2033-08-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0990
---

Previous quiz answer — SRE & Engineering Judgement · PDF #989
Topic: Explain enterprise platform modernization.
Which plan better controls migration risk?

D. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.

Why: Migrations change more than hosting. Validate data, networking, identity, dependencies and operations. Some state changes cannot be simply rolled back; plan forward recovery and reconciliation where needed.

Practical takeaway: Define a measurable stop condition and rehearse a representative cutover before production.

Today's SRE & Engineering Judgement scenario quiz · PDF #990

Interview topic: Describe migrating from monolith to microservices.

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.
B. Split the application into more services without clarifying boundaries.
C. Treat unchanged JSON field names as proof of unchanged semantics.
D. Let every consumer write directly into another service’s database.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
