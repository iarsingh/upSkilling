---
date: 2028-02-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0372
---

Previous quiz answer — Terraform & IaC · PDF #371
Topic: What is remote state?
Which practice most directly protects state coordination?

C. Use a secured remote backend with supported locking and serialize operations for the same state.

Why: State maps configuration addresses to managed objects and can contain sensitive values. Locking coordinates writers when supported; it does not replace backend access control, encryption, versioning and recovery procedures.

Practical takeaway: Before clearing a stale lock, establish that no live writer remains and preserve recoverable state history.

Today's Terraform & IaC scenario quiz · PDF #372

Interview topic: Explain state locking.

Two automation jobs try to change resources managed by the same Terraform state at the same time.

Which practice most directly protects state coordination?

A. Delete the lock without checking whether an operation is still running.
B. Disable locking whenever another job is active.
C. Use a secured remote backend with supported locking and serialize operations for the same state.
D. Copy the state into separate writable files and apply both independently.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
