---
date: 2033-01-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0902
---

Previous quiz answer — SRE & Engineering Judgement · PDF #901
Topic: Explain infrastructure drift remediation.
What should happen before apply?

A. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.

Why: A plan describes proposed changes under current configuration and state; reviewers must understand destructive actions. Provider behavior, identity changes and lifecycle settings can trigger replacement. Verify backups and avoid assuming every change is reversible.

Practical takeaway: Review the exact plan artifact and ensure the approved inputs are the ones applied.

Today's SRE & Engineering Judgement scenario quiz · PDF #902

Interview topic: Describe an IaC governance project.

A required security policy only prints warnings, so a noncompliant resource is still promoted to production.

Which change makes the control enforceable?

A. Change the warning color without changing deployment behavior.
B. Let an application silently grant itself the required exception.
C. Apply the rule only after the next incident.
D. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
