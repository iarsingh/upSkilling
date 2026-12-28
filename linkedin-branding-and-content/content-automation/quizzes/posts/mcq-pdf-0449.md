---
date: 2028-05-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0449
---

Previous quiz answer — Terraform & IaC · PDF #448
Topic: Explain Terraform recovery strategies.
Which practice most directly protects state coordination?

C. Use a secured remote backend with supported locking and serialize operations for the same state.

Why: State maps configuration addresses to managed objects and can contain sensitive values. Locking coordinates writers when supported; it does not replace backend access control, encryption, versioning and recovery procedures.

Practical takeaway: Before clearing a stale lock, establish that no live writer remains and preserve recoverable state history.

Today's Terraform & IaC scenario quiz · PDF #449

Interview topic: What is declarative infrastructure?

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.
B. Assume a workspace name alone is a complete access-control boundary.
C. Use one administrator identity and one unreviewed apply for all environments.
D. Duplicate every module without versioning or review.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
