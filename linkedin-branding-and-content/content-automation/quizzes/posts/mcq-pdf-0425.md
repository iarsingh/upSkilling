---
date: 2030-01-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0425
---

Previous quiz answer — Terraform & IaC · PDF #424
Topic: Explain Terraform pipelines.
What should happen before apply?

B. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.

Why: A plan describes proposed changes under current configuration and state; reviewers must understand destructive actions. Provider behavior, identity changes and lifecycle settings can trigger replacement. Verify backups and avoid assuming every change is reversible.

Practical takeaway: Review the exact plan artifact and ensure the approved inputs are the ones applied.

Today's Terraform & IaC scenario quiz · PDF #425

Interview topic: What is GitOps with Terraform?

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Assume a workspace name alone is a complete access-control boundary.
B. Use one administrator identity and one unreviewed apply for all environments.
C. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.
D. Duplicate every module without versioning or review.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
