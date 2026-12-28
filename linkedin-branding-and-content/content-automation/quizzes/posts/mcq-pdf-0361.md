---
date: 2028-02-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0361
---

Previous quiz answer — CI/CD & GitOps · PDF #360
Topic: Design a production-grade GitOps pipeline.
Why does this happen, and how should the intended change be retained?

A. The controller reconciles declared desired state; record the intended change in the approved source of truth.

Why: Reconciliation compares live resources with declared desired state. Emergency changes need an explicit process to update that state and preserve an audit trail. The source of truth and reconciliation policy should be documented.

Practical takeaway: After emergency recovery, reconcile the durable configuration so the next sync does not undo the fix.

Today's Terraform & IaC scenario quiz · PDF #361

Interview topic: What is Terraform?

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Assume a workspace name alone is a complete access-control boundary.
B. Duplicate every module without versioning or review.
C. Use one administrator identity and one unreviewed apply for all environments.
D. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
