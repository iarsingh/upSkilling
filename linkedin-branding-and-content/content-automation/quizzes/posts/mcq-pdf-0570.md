---
date: 2028-09-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0570
---

Previous quiz answer — GCP & Cloud · PDF #569
Topic: What is Internal Load Balancer?
Which layered response best protects the service?

C. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.

Why: Load balancing distributes traffic; filtering, caching, throttling and authorization have different purposes. Apply controls at appropriate boundaries and verify that they do not block legitimate traffic or expose private responses.

Practical takeaway: Monitor accepted and rejected traffic by relevant dimensions and retain a safe rollback for overly broad rules.

Today's GCP & Cloud scenario quiz · PDF #570

Interview topic: Explain External Load Balancer.

A public API has healthy backend instances but receives abusive traffic that consumes application capacity and affects legitimate users.

Which layered response best protects the service?

A. Assume a load balancer automatically provides application-level authorization.
B. Scale backend instances indefinitely without limiting abusive demand.
C. Cache every authenticated write response publicly.
D. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
