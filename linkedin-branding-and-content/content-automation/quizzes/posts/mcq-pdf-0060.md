---
date: 2027-09-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0060
---

Previous quiz answer — MLOps · PDF #59
Topic: Explain fairness in ML.
Which monitoring design would best expose this failure?

B. Track delayed outcome quality and segment-level errors alongside latency, failures and data-health signals.

Why: System health and predictive quality are different dimensions. Join predictions to trustworthy outcomes where permitted and examine relevant segments. Explainability and fairness reviews need domain context and do not replace performance evaluation.

Practical takeaway: Define owners and safe fallback actions for both service-health and prediction-quality alerts.

Today's MLOps scenario quiz · PDF #60

Interview topic: What is ML debt?

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
B. Record the model name but overwrite its artifact on each release.
C. Store the training script without recording inputs or dependencies.
D. Keep only the final evaluation score in a dashboard.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
