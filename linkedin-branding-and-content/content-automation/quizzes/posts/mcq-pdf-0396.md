---
date: 2028-03-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0396
---

Previous quiz answer — Terraform & IaC · PDF #395
Topic: What is infrastructure modularization?
Which validation adds evidence beyond syntax checks?

A. Test the expected allowed and denied behavior in a controlled environment and review the proposed changes.

Why: Syntax and static checks cannot establish every runtime property. Combine reviewed plans, policy checks and targeted behavior tests. Keep test infrastructure isolated and account for cleanup and cost.

Practical takeaway: Choose a small test that verifies a critical permission or connectivity contract rather than mirroring configuration text.

Today's Terraform & IaC scenario quiz · PDF #396

Interview topic: Explain Terraform security.

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Assume a workspace name alone is a complete access-control boundary.
B. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.
C. Use one administrator identity and one unreviewed apply for all environments.
D. Duplicate every module without versioning or review.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
