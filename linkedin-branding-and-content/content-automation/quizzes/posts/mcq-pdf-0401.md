---
date: 2028-03-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0401
---

Previous quiz answer — Terraform & IaC · PDF #400
Topic: Explain environment management.
Which validation adds evidence beyond syntax checks?

B. Test the expected allowed and denied behavior in a controlled environment and review the proposed changes.

Why: Syntax and static checks cannot establish every runtime property. Combine reviewed plans, policy checks and targeted behavior tests. Keep test infrastructure isolated and account for cleanup and cost.

Practical takeaway: Choose a small test that verifies a critical permission or connectivity contract rather than mirroring configuration text.

Today's Terraform & IaC scenario quiz · PDF #401

Interview topic: What are Terraform anti-patterns?

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Duplicate every module without versioning or review.
B. Use one administrator identity and one unreviewed apply for all environments.
C. Assume a workspace name alone is a complete access-control boundary.
D. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
