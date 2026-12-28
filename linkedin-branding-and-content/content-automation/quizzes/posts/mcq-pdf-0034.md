---
date: 2027-03-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0034
---

Previous quiz answer — MLOps · PDF #33
Topic: What is schema validation?
Which change most directly addresses this risk?

D. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Why: Training-serving skew can come from different transformations, time windows or data availability. A shared definition helps, but teams must also test point-in-time correctness, schema contracts and freshness.

Practical takeaway: Replay representative requests and compare the exact feature values used during training and serving.

Today's MLOps scenario quiz · PDF #34

Interview topic: Explain ML pipeline orchestration.

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Store the training script without recording inputs or dependencies.
B. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
C. Keep only the final evaluation score in a dashboard.
D. Record the model name but overwrite its artifact on each release.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
