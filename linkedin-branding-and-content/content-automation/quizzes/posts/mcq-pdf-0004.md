---
date: 2027-02-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0004
---

Previous quiz answer — MLOps · PDF #3
Topic: Explain the ML lifecycle.
Which change most directly makes the release reproducible and traceable?

D. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #4

Interview topic: What are the stages of an ML pipeline?

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Keep only the final evaluation score in a dashboard.
B. Store the training script without recording inputs or dependencies.
C. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
D. Record the model name but overwrite its artifact on each release.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
