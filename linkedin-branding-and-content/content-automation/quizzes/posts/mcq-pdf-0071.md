---
date: 2027-04-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0071
---

Previous quiz answer — MLOps · PDF #70
Topic: What is reproducible training?
Which change most directly makes the release reproducible and traceable?

B. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #71

Interview topic: Explain model packaging.

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
B. Keep only the final evaluation score in a dashboard.
C. Record the model name but overwrite its artifact on each release.
D. Store the training script without recording inputs or dependencies.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
