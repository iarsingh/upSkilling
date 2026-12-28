---
date: 2032-04-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0786
---

Previous quiz answer — System Design · PDF #785
Topic: What is Redis?
Which combination directly reduces this cache-stampede risk?

A. Spread expirations with jitter and coalesce concurrent fills for the same key.

Why: Expiration jitter reduces synchronized misses, while request coalescing limits duplicate fill work. Bounded stale serving can help where permitted. Cache consistency, invalidation and source-of-truth ownership still require explicit design.

Practical takeaway: Load-test simultaneous misses and observe database request amplification.

Today's System Design scenario quiz · PDF #786

Interview topic: Explain CDN.

A public API has healthy backend instances but receives abusive traffic that consumes application capacity and affects legitimate users.

Which layered response best protects the service?

A. Scale backend instances indefinitely without limiting abusive demand.
B. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.
C. Cache every authenticated write response publicly.
D. Assume a load balancer automatically provides application-level authorization.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
