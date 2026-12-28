---
date: 2027-02-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0007
---

Previous quiz answer — MLOps · PDF #6
Topic: What is model drift?
What is the strongest first response?

C. Check data and schema integrity, then assess distribution changes and available outcome metrics before retraining.

Why: An input shift can result from a genuine population change or a broken data pipeline. Drift is a diagnostic signal, not proof of degraded outcomes. Rule out corruption, segment the change and evaluate performance when labels are available.

Practical takeaway: Keep separate alerts for schema failures, feature drift and measured prediction quality.

Today's MLOps scenario quiz · PDF #7

Interview topic: What is data drift?

A feature-distribution alert fires after a product launch. Ground-truth labels arrive a week later, and an upstream schema change was deployed yesterday.

What is the strongest first response?

A. Assume every input shift proves concept drift.
B. Check data and schema integrity, then assess distribution changes and available outcome metrics before retraining.
C. Ignore the alert until annual model review.
D. Retrain and promote a model solely because a drift statistic crossed a threshold.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
