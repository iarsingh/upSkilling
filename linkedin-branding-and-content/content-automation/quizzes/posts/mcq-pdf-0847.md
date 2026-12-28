---
date: 2029-06-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0847
---

Previous quiz answer — System Design · PDF #846
Topic: Explain hybrid cloud architecture.
Which network design is most defensible?

B. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.

Why: Private addressing, NAT, routing, DNS, firewalls and identity address different concerns. A private workload still needs a working and governed path to required dependencies. Avoid treating one network setting as a complete security architecture.

Practical takeaway: Test approved and denied paths from the actual workload environment, not only from an engineer’s laptop.

Today's System Design scenario quiz · PDF #847

Interview topic: What is API-first design?

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Split the application into more services without clarifying boundaries.
B. Treat unchanged JSON field names as proof of unchanged semantics.
C. Let every consumer write directly into another service’s database.
D. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
