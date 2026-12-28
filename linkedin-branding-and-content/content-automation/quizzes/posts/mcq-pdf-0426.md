---
date: 2030-01-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0426
---

Previous quiz answer — Terraform & IaC · PDF #425
Topic: What is GitOps with Terraform?
Which structure most directly limits accidental cross-environment changes?

C. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #426

Interview topic: Explain Atlantis.

A planned infrastructure change unexpectedly replaces a stateful database that should have been preserved.

What should happen before apply?

A. Run destroy first to make the plan simpler.
B. Apply immediately because a plan is equivalent to approval.
C. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.
D. Ignore replacement actions if resource names look familiar.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
