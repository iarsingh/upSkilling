---
date: 2027-09-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0069
---

Previous quiz answer — MLOps · PDF #68
Topic: Explain CI/CD for ML.
Which improvement most directly increases useful release confidence?

A. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's MLOps scenario quiz · PDF #69

Interview topic: What is CT in MLOps?

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Store the training script without recording inputs or dependencies.
B. Record the model name but overwrite its artifact on each release.
C. Keep only the final evaluation score in a dashboard.
D. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
