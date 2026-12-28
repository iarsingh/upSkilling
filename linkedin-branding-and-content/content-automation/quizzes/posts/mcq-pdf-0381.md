---
date: 2029-09-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0381
---

Previous quiz answer — Terraform & IaC · PDF #380
Topic: Explain taint in Terraform.
Which structure most directly limits accidental cross-environment changes?

C. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #381

Interview topic: What is drift detection?

A planned infrastructure change unexpectedly replaces a stateful database that should have been preserved.

What should happen before apply?

A. Ignore replacement actions if resource names look familiar.
B. Run destroy first to make the plan simpler.
C. Apply immediately because a plan is equivalent to approval.
D. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
