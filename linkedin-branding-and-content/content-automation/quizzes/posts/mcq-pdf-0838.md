---
date: 2029-06-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0838
---

Previous quiz answer — System Design · PDF #837
Topic: What is lakehouse?
Which design best supports a reliable analytical pipeline?

B. Version schemas and transformations, validate inputs and outputs, and make backfills traceable and safe to repeat.

Why: Managed compute and orchestration do not remove responsibility for data semantics. Record lineage, validate contracts, define replay behavior and control backfill load. Storage, processing and orchestration products solve different parts of the pipeline.

Practical takeaway: Reconcile counts and key business aggregates before and after a representative backfill.

Today's System Design scenario quiz · PDF #838

Interview topic: Explain ML platform design.

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Store the training script without recording inputs or dependencies.
B. Record the model name but overwrite its artifact on each release.
C. Keep only the final evaluation score in a dashboard.
D. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
