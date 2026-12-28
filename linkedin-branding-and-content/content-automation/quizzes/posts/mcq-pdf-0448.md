---
date: 2030-02-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0448
---

Previous quiz answer — Terraform & IaC · PDF #447
Topic: What are common Terraform failures?
Which structure most directly limits accidental cross-environment changes?

C. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #448

Interview topic: Explain Terraform recovery strategies.

Two automation jobs try to change resources managed by the same Terraform state at the same time.

Which practice most directly protects state coordination?

A. Delete the lock without checking whether an operation is still running.
B. Copy the state into separate writable files and apply both independently.
C. Use a secured remote backend with supported locking and serialize operations for the same state.
D. Disable locking whenever another job is active.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
