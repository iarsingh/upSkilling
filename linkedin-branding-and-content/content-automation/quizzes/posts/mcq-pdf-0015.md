---
date: 2027-05-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0015
---

Previous quiz answer — MLOps · PDF #14
Topic: What is feature engineering?
Which change most directly addresses this risk?

D. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Why: Training-serving skew can come from different transformations, time windows or data availability. A shared definition helps, but teams must also test point-in-time correctness, schema contracts and freshness.

Practical takeaway: Replay representative requests and compare the exact feature values used during training and serving.

Today's MLOps scenario quiz · PDF #15

Interview topic: What is feature store?

Training uses a corrected daily aggregate, while online inference uses a differently implemented real-time calculation. Offline quality looks strong but production quality is weak.

Which change most directly addresses this risk?

A. Use future observations in training features to improve validation scores.
B. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.
C. Compare only column names and ignore transformation logic.
D. Increase model size without inspecting the features.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
