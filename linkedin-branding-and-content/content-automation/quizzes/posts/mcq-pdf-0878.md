---
date: 2032-11-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0878
---

Previous quiz answer — SRE & Engineering Judgement · PDF #877
Topic: Explain a monitoring gap you identified.
Which addition most directly closes this visibility gap?

D. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's SRE & Engineering Judgement scenario quiz · PDF #878

Interview topic: Describe your on-call experience.

A customer-facing service is failing during a recent release. Several engineers start changing unrelated settings, and nobody owns communication or the recovery decision.

Which incident response is strongest?

A. Delay mitigation until one engineer proves the complete root cause.
B. Let all responders independently change production without coordination.
C. Assign incident roles, assess impact, coordinate a safe mitigation, and preserve a timeline for follow-up learning.
D. Treat finding one person to blame as the incident’s success criterion.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
