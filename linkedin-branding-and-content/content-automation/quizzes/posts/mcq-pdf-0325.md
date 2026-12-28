---
date: 2029-05-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0325
---

Previous quiz answer — CI/CD & GitOps · PDF #324
Topic: Explain DORA metrics.
Which addition most directly closes this visibility gap?

A. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's CI/CD & GitOps scenario quiz · PDF #325

Interview topic: What is policy as code?

A required security policy only prints warnings, so a noncompliant resource is still promoted to production.

Which change makes the control enforceable?

A. Let an application silently grant itself the required exception.
B. Change the warning color without changing deployment behavior.
C. Apply the rule only after the next incident.
D. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
