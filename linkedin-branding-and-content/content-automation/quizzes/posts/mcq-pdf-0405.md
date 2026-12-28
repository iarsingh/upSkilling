---
date: 2029-11-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0405
---

Previous quiz answer — Terraform & IaC · PDF #404
Topic: Explain provider versioning.
Which change most directly makes the release reproducible and traceable?

A. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's Terraform & IaC scenario quiz · PDF #405

Interview topic: What is Terraform locking issue?

Two automation jobs try to change resources managed by the same Terraform state at the same time.

Which practice most directly protects state coordination?

A. Use a secured remote backend with supported locking and serialize operations for the same state.
B. Copy the state into separate writable files and apply both independently.
C. Disable locking whenever another job is active.
D. Delete the lock without checking whether an operation is still running.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
