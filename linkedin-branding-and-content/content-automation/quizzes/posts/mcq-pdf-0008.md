---
date: 2027-05-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0008
---

Previous quiz answer — MLOps · PDF #7
Topic: What is data drift?
What is the strongest first response?

B. Check data and schema integrity, then assess distribution changes and available outcome metrics before retraining.

Why: An input shift can result from a genuine population change or a broken data pipeline. Drift is a diagnostic signal, not proof of degraded outcomes. Rule out corruption, segment the change and evaluate performance when labels are available.

Practical takeaway: Keep separate alerts for schema failures, feature drift and measured prediction quality.

Today's MLOps scenario quiz · PDF #8

Interview topic: What is concept drift?

A fraud model sees similar transaction input distributions, but the relationship between those inputs and confirmed fraud outcomes has changed.

Which diagnosis best fits this observation?

A. The model necessarily has a software memory leak.
B. Input drift is proven solely because a dashboard changed color.
C. Concept drift: the conditional relationship between features and outcomes has changed.
D. Unchanged input distributions prove the model still performs well.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
