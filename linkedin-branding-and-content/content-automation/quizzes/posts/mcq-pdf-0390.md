---
date: 2029-10-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0390
---

Previous quiz answer — Terraform & IaC · PDF #389
Topic: What is Terraform Enterprise?
What should happen before apply?

A. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.

Why: A plan describes proposed changes under current configuration and state; reviewers must understand destructive actions. Provider behavior, identity changes and lifecycle settings can trigger replacement. Verify backups and avoid assuming every change is reversible.

Practical takeaway: Review the exact plan artifact and ensure the approved inputs are the ones applied.

Today's Terraform & IaC scenario quiz · PDF #390

Interview topic: Explain policy as code in Terraform.

A required security policy only prints warnings, so a noncompliant resource is still promoted to production.

Which change makes the control enforceable?

A. Apply the rule only after the next incident.
B. Change the warning color without changing deployment behavior.
C. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.
D. Let an application silently grant itself the required exception.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
