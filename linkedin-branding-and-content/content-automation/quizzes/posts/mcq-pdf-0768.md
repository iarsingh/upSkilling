---
date: 2029-03-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0768
---

Previous quiz answer — System Design · PDF #767
Topic: What is resiliency?
Which design practice most directly reduces this contract risk?

C. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's System Design scenario quiz · PDF #768

Interview topic: Explain load balancing strategies.

A public API has healthy backend instances but receives abusive traffic that consumes application capacity and affects legitimate users.

Which layered response best protects the service?

A. Cache every authenticated write response publicly.
B. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.
C. Assume a load balancer automatically provides application-level authorization.
D. Scale backend instances indefinitely without limiting abusive demand.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
