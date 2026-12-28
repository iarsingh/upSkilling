---
date: 2033-08-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0987
---

Previous quiz answer — SRE & Engineering Judgement · PDF #986
Topic: Describe implementing observability at scale.
Which addition most directly closes this visibility gap?

C. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's SRE & Engineering Judgement scenario quiz · PDF #987

Interview topic: Explain SRE best practices.

A customer-facing service is failing during a recent release. Several engineers start changing unrelated settings, and nobody owns communication or the recovery decision.

Which incident response is strongest?

A. Assign incident roles, assess impact, coordinate a safe mitigation, and preserve a timeline for follow-up learning.
B. Delay mitigation until one engineer proves the complete root cause.
C. Let all responders independently change production without coordination.
D. Treat finding one person to blame as the incident’s success criterion.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
