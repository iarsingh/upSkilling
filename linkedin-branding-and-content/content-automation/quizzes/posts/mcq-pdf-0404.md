---
date: 2029-11-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0404
---

Previous quiz answer — Terraform & IaC · PDF #403
Topic: What is state migration?
Which practice most directly protects state coordination?

B. Use a secured remote backend with supported locking and serialize operations for the same state.

Why: State maps configuration addresses to managed objects and can contain sensitive values. Locking coordinates writers when supported; it does not replace backend access control, encryption, versioning and recovery procedures.

Practical takeaway: Before clearing a stale lock, establish that no live writer remains and preserve recoverable state history.

Today's Terraform & IaC scenario quiz · PDF #404

Interview topic: Explain provider versioning.

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
B. Keep only the final evaluation score in a dashboard.
C. Record the model name but overwrite its artifact on each release.
D. Store the training script without recording inputs or dependencies.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
