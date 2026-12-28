---
date: 2027-02-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0005
---

Previous quiz answer — MLOps · PDF #4
Topic: What are the stages of an ML pipeline?
Which change most directly makes the release reproducible and traceable?

C. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #5

Interview topic: Difference between DevOps and MLOps?

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Store the training script without recording inputs or dependencies.
B. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
C. Record the model name but overwrite its artifact on each release.
D. Keep only the final evaluation score in a dashboard.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
