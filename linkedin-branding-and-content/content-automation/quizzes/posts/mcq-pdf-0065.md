---
date: 2027-04-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0065
---

Previous quiz answer — MLOps · PDF #64
Topic: Explain feature pipelines.
Which change most directly addresses this risk?

B. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Why: Training-serving skew can come from different transformations, time windows or data availability. A shared definition helps, but teams must also test point-in-time correctness, schema contracts and freshness.

Practical takeaway: Replay representative requests and compare the exact feature values used during training and serving.

Today's MLOps scenario quiz · PDF #65

Interview topic: What is metadata management?

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Keep only the final evaluation score in a dashboard.
B. Store the training script without recording inputs or dependencies.
C. Record the model name but overwrite its artifact on each release.
D. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
