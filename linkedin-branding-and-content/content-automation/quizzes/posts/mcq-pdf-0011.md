---
date: 2027-02-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0011
---

Previous quiz answer — MLOps · PDF #10
Topic: What tools are used for drift monitoring?
Which addition most directly closes this visibility gap?

C. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's MLOps scenario quiz · PDF #11

Interview topic: Explain model versioning.

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Record the model name but overwrite its artifact on each release.
B. Store the training script without recording inputs or dependencies.
C. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
D. Keep only the final evaluation score in a dashboard.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
