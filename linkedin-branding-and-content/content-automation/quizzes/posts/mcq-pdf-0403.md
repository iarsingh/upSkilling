---
date: 2028-03-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0403
---

Previous quiz answer — Terraform & IaC · PDF #402
Topic: Explain state file security.
Which practice most directly protects state coordination?

B. Use a secured remote backend with supported locking and serialize operations for the same state.

Why: State maps configuration addresses to managed objects and can contain sensitive values. Locking coordinates writers when supported; it does not replace backend access control, encryption, versioning and recovery procedures.

Practical takeaway: Before clearing a stale lock, establish that no live writer remains and preserve recoverable state history.

Today's Terraform & IaC scenario quiz · PDF #403

Interview topic: What is state migration?

Two automation jobs try to change resources managed by the same Terraform state at the same time.

Which practice most directly protects state coordination?

A. Delete the lock without checking whether an operation is still running.
B. Use a secured remote backend with supported locking and serialize operations for the same state.
C. Disable locking whenever another job is active.
D. Copy the state into separate writable files and apply both independently.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
