---
date: 2027-05-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0006
---

Previous quiz answer — MLOps · PDF #5
Topic: Difference between DevOps and MLOps?
Which change most directly makes the release reproducible and traceable?

B. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #6

Interview topic: What is model drift?

A feature-distribution alert fires after a product launch. Ground-truth labels arrive a week later, and an upstream schema change was deployed yesterday.

What is the strongest first response?

A. Retrain and promote a model solely because a drift statistic crossed a threshold.
B. Ignore the alert until annual model review.
C. Check data and schema integrity, then assess distribution changes and available outcome metrics before retraining.
D. Assume every input shift proves concept drift.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
