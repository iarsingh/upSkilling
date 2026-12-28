---
date: 2030-02-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0442
---

Previous quiz answer — Terraform & IaC · PDF #441
Topic: What is Terraform state encryption?
Which practice most directly protects state coordination?

A. Use a secured remote backend with supported locking and serialize operations for the same state.

Why: State maps configuration addresses to managed objects and can contain sensitive values. Locking coordinates writers when supported; it does not replace backend access control, encryption, versioning and recovery procedures.

Practical takeaway: Before clearing a stale lock, establish that no live writer remains and preserve recoverable state history.

Today's Terraform & IaC scenario quiz · PDF #442

Interview topic: Explain backend migration.

A team plans to move a stateful service to a new platform in one cutover, with no reconciliation checks or route back if writes diverge.

Which plan better controls migration risk?

A. Move all traffic at once and compare only the homepage response.
B. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.
C. Delete the old system before validating the new data path.
D. Assume identical infrastructure names imply equivalent behavior.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
