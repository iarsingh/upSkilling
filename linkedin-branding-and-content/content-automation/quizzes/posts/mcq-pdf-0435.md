---
date: 2030-01-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0435
---

Previous quiz answer — Terraform & IaC · PDF #434
Topic: Explain resource graph dependencies.
Which structure most directly limits accidental cross-environment changes?

B. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #435

Interview topic: What is data source?

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.
B. Duplicate every module without versioning or review.
C. Use one administrator identity and one unreviewed apply for all environments.
D. Assume a workspace name alone is a complete access-control boundary.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
