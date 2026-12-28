---
date: 2029-08-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0901
---

Previous quiz answer — SRE & Engineering Judgement · PDF #900
Topic: Describe canary deployment monitoring.
Which addition most directly closes this visibility gap?

C. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's SRE & Engineering Judgement scenario quiz · PDF #901

Interview topic: Explain infrastructure drift remediation.

A planned infrastructure change unexpectedly replaces a stateful database that should have been preserved.

What should happen before apply?

A. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.
B. Run destroy first to make the plan simpler.
C. Ignore replacement actions if resource names look familiar.
D. Apply immediately because a plan is equivalent to approval.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
