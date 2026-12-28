---
date: 2030-02-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0443
---

Previous quiz answer — Terraform & IaC · PDF #442
Topic: Explain backend migration.
Which plan better controls migration risk?

B. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.

Why: Migrations change more than hosting. Validate data, networking, identity, dependencies and operations. Some state changes cannot be simply rolled back; plan forward recovery and reconciliation where needed.

Practical takeaway: Define a measurable stop condition and rehearse a representative cutover before production.

Today's Terraform & IaC scenario quiz · PDF #443

Interview topic: What are Terraform workspaces use cases?

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Duplicate every module without versioning or review.
B. Use one administrator identity and one unreviewed apply for all environments.
C. Assume a workspace name alone is a complete access-control boundary.
D. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
