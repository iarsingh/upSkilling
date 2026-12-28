---
date: 2029-10-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0388
---

Previous quiz answer — Terraform & IaC · PDF #387
Topic: What is state corruption?
Which practice most directly protects state coordination?

B. Use a secured remote backend with supported locking and serialize operations for the same state.

Why: State maps configuration addresses to managed objects and can contain sensitive values. Locking coordinates writers when supported; it does not replace backend access control, encryption, versioning and recovery procedures.

Practical takeaway: Before clearing a stale lock, establish that no live writer remains and preserve recoverable state history.

Today's Terraform & IaC scenario quiz · PDF #388

Interview topic: Explain Terraform Cloud.

A planned infrastructure change unexpectedly replaces a stateful database that should have been preserved.

What should happen before apply?

A. Apply immediately because a plan is equivalent to approval.
B. Ignore replacement actions if resource names look familiar.
C. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.
D. Run destroy first to make the plan simpler.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
