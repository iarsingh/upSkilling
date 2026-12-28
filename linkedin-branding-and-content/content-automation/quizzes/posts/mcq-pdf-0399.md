---
date: 2029-11-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0399
---

Previous quiz answer — Terraform & IaC · PDF #398
Topic: Explain provider authentication.
Which rotation design best addresses this failure?

C. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.

Why: Rotation is an end-to-end process involving issuer, delivery, clients and revocation. Different applications reload credentials differently. Limit exposure, record ownership and test both new credential use and old credential rejection.

Practical takeaway: Run a rotation exercise that verifies a real client switches and the old credential is revoked.

Today's Terraform & IaC scenario quiz · PDF #399

Interview topic: What is Terraform workspace isolation?

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Assume a workspace name alone is a complete access-control boundary.
B. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.
C. Duplicate every module without versioning or review.
D. Use one administrator identity and one unreviewed apply for all environments.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
