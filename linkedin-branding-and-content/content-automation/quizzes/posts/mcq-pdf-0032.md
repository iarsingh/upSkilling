---
date: 2027-07-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0032
---

Previous quiz answer — MLOps · PDF #31
Topic: What is feature drift?
What is the strongest first response?

B. Check data and schema integrity, then assess distribution changes and available outcome metrics before retraining.

Why: An input shift can result from a genuine population change or a broken data pipeline. Drift is a diagnostic signal, not proof of degraded outcomes. Rule out corruption, segment the change and evaluate performance when labels are available.

Practical takeaway: Keep separate alerts for schema failures, feature drift and measured prediction quality.

Today's MLOps scenario quiz · PDF #32

Interview topic: Explain data validation.

Training uses a corrected daily aggregate, while online inference uses a differently implemented real-time calculation. Offline quality looks strong but production quality is weak.

Which change most directly addresses this risk?

A. Use future observations in training features to improve validation scores.
B. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.
C. Compare only column names and ignore transformation logic.
D. Increase model size without inspecting the features.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
