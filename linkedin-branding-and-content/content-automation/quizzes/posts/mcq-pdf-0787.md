---
date: 2032-04-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0787
---

Previous quiz answer — System Design · PDF #786
Topic: Explain CDN.
Which layered response best protects the service?

B. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.

Why: Load balancing distributes traffic; filtering, caching, throttling and authorization have different purposes. Apply controls at appropriate boundaries and verify that they do not block legitimate traffic or expose private responses.

Practical takeaway: Monitor accepted and rejected traffic by relevant dimensions and retain a safe rollback for overly broad rules.

Today's System Design scenario quiz · PDF #787

Interview topic: What is edge computing?

A public API has healthy backend instances but receives abusive traffic that consumes application capacity and affects legitimate users.

Which layered response best protects the service?

A. Assume a load balancer automatically provides application-level authorization.
B. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.
C. Cache every authenticated write response publicly.
D. Scale backend instances indefinitely without limiting abusive demand.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
