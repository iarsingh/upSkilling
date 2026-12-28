---
date: 2027-05-12
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0087
---

Previous quiz answer — MLOps · PDF #86
Topic: What is feature parity?
Which change most directly addresses this risk?

B. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Why: Training-serving skew can come from different transformations, time windows or data availability. A shared definition helps, but teams must also test point-in-time correctness, schema contracts and freshness.

Practical takeaway: Replay representative requests and compare the exact feature values used during training and serving.

Today's MLOps scenario quiz · PDF #87

Interview topic: Explain data contracts.

Training uses a corrected daily aggregate, while online inference uses a differently implemented real-time calculation. Offline quality looks strong but production quality is weak.

Which change most directly addresses this risk?

A. Increase model size without inspecting the features.
B. Compare only column names and ignore transformation logic.
C. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.
D. Use future observations in training features to improve validation scores.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
