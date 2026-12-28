---
date: 2032-07-11
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0819
---

Previous quiz answer — System Design · PDF #818
Topic: Explain API throttling.
Which policy better protects fairness and total capacity?

C. Combine trusted per-tenant limits with an overall service-capacity limit and defined burst behavior.

Why: Per-tenant limits isolate demand, while a global limit protects shared capacity. Choose burst allowance, enforcement consistency and failure behavior deliberately. Bind the key to a trusted identity rather than uncontrolled user input.

Practical takeaway: Monitor accepted and rejected requests by tenant and test distributed enforcement behavior.

Today's System Design scenario quiz · PDF #819

Interview topic: What is resilience testing?

A team wants to prove recovery behavior by injecting a failure into production, but has no stop condition or confirmed rollback path.

What should be established before the experiment?

A. No monitoring, so the outcome is not biased.
B. A plan to make the largest possible failure for dramatic results.
C. A statement that every incident automatically validates resilience.
D. A testable hypothesis, bounded blast radius, observability, authorization and explicit abort and recovery procedures.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
