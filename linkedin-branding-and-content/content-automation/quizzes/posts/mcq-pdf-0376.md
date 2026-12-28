---
date: 2029-09-12
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0376
---

Previous quiz answer — Terraform & IaC · PDF #375
Topic: What is interpolation?
Which structure most directly limits accidental cross-environment changes?

B. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #376

Interview topic: Explain variables in Terraform.

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Use one administrator identity and one unreviewed apply for all environments.
B. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.
C. Assume a workspace name alone is a complete access-control boundary.
D. Duplicate every module without versioning or review.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
