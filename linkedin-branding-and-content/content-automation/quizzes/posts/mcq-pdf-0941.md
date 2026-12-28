---
date: 2033-04-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0941
---

Previous quiz answer — SRE & Engineering Judgement · PDF #940
Topic: Describe chaos engineering implementation.
What should be established before the experiment?

B. A testable hypothesis, bounded blast radius, observability, authorization and explicit abort and recovery procedures.

Why: Resilience experiments should produce evidence about a defined failure response. Start with controlled environments and limited scope as appropriate, and stop when guardrails are crossed. A failure injection without a hypothesis is not a useful experiment.

Practical takeaway: Practise abort and recovery paths before exposing customer traffic to a new experiment.

Today's SRE & Engineering Judgement scenario quiz · PDF #941

Interview topic: Explain handling a cascading failure.

A customer-facing service is failing during a recent release. Several engineers start changing unrelated settings, and nobody owns communication or the recovery decision.

Which incident response is strongest?

A. Assign incident roles, assess impact, coordinate a safe mitigation, and preserve a timeline for follow-up learning.
B. Delay mitigation until one engineer proves the complete root cause.
C. Treat finding one person to blame as the incident’s success criterion.
D. Let all responders independently change production without coordination.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
