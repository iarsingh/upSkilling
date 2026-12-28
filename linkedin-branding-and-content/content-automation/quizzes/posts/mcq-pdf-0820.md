---
date: 2029-05-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0820
---

Previous quiz answer — System Design · PDF #819
Topic: What is resilience testing?
What should be established before the experiment?

D. A testable hypothesis, bounded blast radius, observability, authorization and explicit abort and recovery procedures.

Why: Resilience experiments should produce evidence about a defined failure response. Start with controlled environments and limited scope as appropriate, and stop when guardrails are crossed. A failure injection without a hypothesis is not a useful experiment.

Practical takeaway: Practise abort and recovery paths before exposing customer traffic to a new experiment.

Today's System Design scenario quiz · PDF #820

Interview topic: Explain chaos engineering.

A team wants to prove recovery behavior by injecting a failure into production, but has no stop condition or confirmed rollback path.

What should be established before the experiment?

A. A statement that every incident automatically validates resilience.
B. A testable hypothesis, bounded blast radius, observability, authorization and explicit abort and recovery procedures.
C. No monitoring, so the outcome is not biased.
D. A plan to make the largest possible failure for dramatic results.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
