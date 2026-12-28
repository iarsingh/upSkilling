---
date: 2028-05-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0445
---

Previous quiz answer — Terraform & IaC · PDF #444
Topic: Explain state sharing issues.
Which practice most directly protects state coordination?

D. Use a secured remote backend with supported locking and serialize operations for the same state.

Why: State maps configuration addresses to managed objects and can contain sensitive values. Locking coordinates writers when supported; it does not replace backend access control, encryption, versioning and recovery procedures.

Practical takeaway: Before clearing a stale lock, establish that no live writer remains and preserve recoverable state history.

Today's Terraform & IaC scenario quiz · PDF #445

Interview topic: What is IaC governance?

A required security policy only prints warnings, so a noncompliant resource is still promoted to production.

Which change makes the control enforceable?

A. Let an application silently grant itself the required exception.
B. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.
C. Change the warning color without changing deployment behavior.
D. Apply the rule only after the next incident.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
