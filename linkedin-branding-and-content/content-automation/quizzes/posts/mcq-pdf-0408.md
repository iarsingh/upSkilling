---
date: 2028-03-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0408
---

Previous quiz answer — Terraform & IaC · PDF #407
Topic: What is Terraform refresh?
What should happen before apply?

B. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.

Why: A plan describes proposed changes under current configuration and state; reviewers must understand destructive actions. Provider behavior, identity changes and lifecycle settings can trigger replacement. Verify backups and avoid assuming every change is reversible.

Practical takeaway: Review the exact plan artifact and ensure the approved inputs are the ones applied.

Today's Terraform & IaC scenario quiz · PDF #408

Interview topic: Explain drift remediation.

A planned infrastructure change unexpectedly replaces a stateful database that should have been preserved.

What should happen before apply?

A. Run destroy first to make the plan simpler.
B. Ignore replacement actions if resource names look familiar.
C. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.
D. Apply immediately because a plan is equivalent to approval.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
