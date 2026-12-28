---
date: 2029-06-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0861
---

Previous quiz answer — System Design · PDF #860
Topic: Design a highly available SaaS application.
Which architecture review best exposes the remaining single point of failure?

D. Map the full dependency and recovery path across regions, then test failure-domain independence and failover.

Why: Availability depends on the complete dependency graph, not just workload replica count. Identity, state, networking, artifact access and operational control paths can share hidden failure domains.

Practical takeaway: Test application service and recovery operations during a simulated regional dependency failure.

Today's SRE & Engineering Judgement scenario quiz · PDF #861

Interview topic: Explain a major production outage you handled.

A customer-facing service is failing during a recent release. Several engineers start changing unrelated settings, and nobody owns communication or the recovery decision.

Which incident response is strongest?

A. Treat finding one person to blame as the incident’s success criterion.
B. Let all responders independently change production without coordination.
C. Assign incident roles, assess impact, coordinate a safe mitigation, and preserve a timeline for follow-up learning.
D. Delay mitigation until one engineer proves the complete root cause.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
