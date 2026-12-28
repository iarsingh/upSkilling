---
date: 2032-03-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0769
---

Previous quiz answer — System Design · PDF #768
Topic: Explain load balancing strategies.
Which layered response best protects the service?

B. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.

Why: Load balancing distributes traffic; filtering, caching, throttling and authorization have different purposes. Apply controls at appropriate boundaries and verify that they do not block legitimate traffic or expose private responses.

Practical takeaway: Monitor accepted and rejected traffic by relevant dimensions and retain a safe rollback for overly broad rules.

Today's System Design scenario quiz · PDF #769

Interview topic: What is distributed system?

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Split the application into more services without clarifying boundaries.
B. Treat unchanged JSON field names as proof of unchanged semantics.
C. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.
D. Let every consumer write directly into another service’s database.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
