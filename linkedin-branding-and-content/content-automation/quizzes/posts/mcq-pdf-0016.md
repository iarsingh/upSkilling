---
date: 2027-03-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0016
---

Previous quiz answer — MLOps · PDF #15
Topic: What is feature store?
Which change most directly addresses this risk?

B. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Why: Training-serving skew can come from different transformations, time windows or data availability. A shared definition helps, but teams must also test point-in-time correctness, schema contracts and freshness.

Practical takeaway: Replay representative requests and compare the exact feature values used during training and serving.

Today's MLOps scenario quiz · PDF #16

Interview topic: Explain offline vs online features.

Training uses a corrected daily aggregate, while online inference uses a differently implemented real-time calculation. Offline quality looks strong but production quality is weak.

Which change most directly addresses this risk?

A. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.
B. Compare only column names and ignore transformation logic.
C. Increase model size without inspecting the features.
D. Use future observations in training features to improve validation scores.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
