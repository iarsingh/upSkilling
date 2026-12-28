---
date: 2028-05-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0444
---

Previous quiz answer — Terraform & IaC · PDF #443
Topic: What are Terraform workspaces use cases?
Which structure most directly limits accidental cross-environment changes?

D. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #444

Interview topic: Explain state sharing issues.

Two automation jobs try to change resources managed by the same Terraform state at the same time.

Which practice most directly protects state coordination?

A. Delete the lock without checking whether an operation is still running.
B. Copy the state into separate writable files and apply both independently.
C. Disable locking whenever another job is active.
D. Use a secured remote backend with supported locking and serialize operations for the same state.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
