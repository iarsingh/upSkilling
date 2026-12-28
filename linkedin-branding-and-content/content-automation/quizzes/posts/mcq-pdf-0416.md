---
date: 2029-12-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0416
---

Previous quiz answer — Terraform & IaC · PDF #415
Topic: What is infrastructure testing?
Which validation adds evidence beyond syntax checks?

C. Test the expected allowed and denied behavior in a controlled environment and review the proposed changes.

Why: Syntax and static checks cannot establish every runtime property. Combine reviewed plans, policy checks and targeted behavior tests. Keep test infrastructure isolated and account for cleanup and cost.

Practical takeaway: Choose a small test that verifies a critical permission or connectivity contract rather than mirroring configuration text.

Today's Terraform & IaC scenario quiz · PDF #416

Interview topic: Explain Kitchen Terraform.

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Use one administrator identity and one unreviewed apply for all environments.
B. Assume a workspace name alone is a complete access-control boundary.
C. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.
D. Duplicate every module without versioning or review.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
