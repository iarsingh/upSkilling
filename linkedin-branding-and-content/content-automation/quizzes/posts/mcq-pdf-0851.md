---
date: 2032-09-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0851
---

Previous quiz answer — System Design · PDF #850
Topic: Explain observability pipeline design.
Which pipeline design better balances investigation and exposure?

D. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Why: Useful logging records actor, operation, time, outcome and correlation where appropriate. Data minimization, redaction, access control and retention reduce unnecessary exposure. Redaction must include exception and tracing paths, not only primary log calls.

Practical takeaway: Test representative sensitive payloads through the complete telemetry pipeline.

Today's System Design scenario quiz · PDF #851

Interview topic: What is DR testing?

A team wants to prove recovery behavior by injecting a failure into production, but has no stop condition or confirmed rollback path.

What should be established before the experiment?

A. A testable hypothesis, bounded blast radius, observability, authorization and explicit abort and recovery procedures.
B. A statement that every incident automatically validates resilience.
C. A plan to make the largest possible failure for dramatic results.
D. No monitoring, so the outcome is not biased.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
