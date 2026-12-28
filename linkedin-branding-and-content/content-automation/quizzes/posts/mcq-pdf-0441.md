---
date: 2028-04-30
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0441
---

Previous quiz answer — Terraform & IaC · PDF #440
Topic: Explain bootstrap scripts.
Which structure most directly limits accidental cross-environment changes?

C. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #441

Interview topic: What is Terraform state encryption?

Two automation jobs try to change resources managed by the same Terraform state at the same time.

Which practice most directly protects state coordination?

A. Use a secured remote backend with supported locking and serialize operations for the same state.
B. Disable locking whenever another job is active.
C. Copy the state into separate writable files and apply both independently.
D. Delete the lock without checking whether an operation is still running.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
