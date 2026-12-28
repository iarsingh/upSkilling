---
date: 2029-12-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0411
---

Previous quiz answer — Terraform & IaC · PDF #410
Topic: Explain Terraform with GCP.
Which structure most directly limits accidental cross-environment changes?

B. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #411

Interview topic: What is Terraform with AWS?

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Duplicate every module without versioning or review.
B. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.
C. Use one administrator identity and one unreviewed apply for all environments.
D. Assume a workspace name alone is a complete access-control boundary.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
