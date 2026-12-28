---
date: 2029-08-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0369
---

Previous quiz answer — Terraform & IaC · PDF #368
Topic: Explain terraform destroy.
What should happen before apply?

D. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.

Why: A plan describes proposed changes under current configuration and state; reviewers must understand destructive actions. Provider behavior, identity changes and lifecycle settings can trigger replacement. Verify backups and avoid assuming every change is reversible.

Practical takeaway: Review the exact plan artifact and ensure the approved inputs are the ones applied.

Today's Terraform & IaC scenario quiz · PDF #369

Interview topic: What are Terraform modules?

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Duplicate every module without versioning or review.
B. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.
C. Use one administrator identity and one unreviewed apply for all environments.
D. Assume a workspace name alone is a complete access-control boundary.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
