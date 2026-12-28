---
date: 2029-08-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0913
---

Previous quiz answer — SRE & Engineering Judgement · PDF #912
Topic: Describe backup restoration testing.
Which action most directly establishes recovery readiness?

A. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.

Why: Replication can copy unwanted changes and does not replace all backup needs. Recovery objectives guide architecture and exercises. Failover includes data, identity, dependencies, capacity, DNS or routing, and operator procedures.

Practical takeaway: Run a bounded recovery exercise and record the actual restoration point and elapsed recovery time.

Today's SRE & Engineering Judgement scenario quiz · PDF #913

Interview topic: Explain a load balancer issue.

A public API has healthy backend instances but receives abusive traffic that consumes application capacity and affects legitimate users.

Which layered response best protects the service?

A. Cache every authenticated write response publicly.
B. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.
C. Assume a load balancer automatically provides application-level authorization.
D. Scale backend instances indefinitely without limiting abusive demand.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
