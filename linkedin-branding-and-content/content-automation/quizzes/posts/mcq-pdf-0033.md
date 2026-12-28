---
date: 2027-03-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0033
---

Previous quiz answer — MLOps · PDF #32
Topic: Explain data validation.
Which change most directly addresses this risk?

B. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Why: Training-serving skew can come from different transformations, time windows or data availability. A shared definition helps, but teams must also test point-in-time correctness, schema contracts and freshness.

Practical takeaway: Replay representative requests and compare the exact feature values used during training and serving.

Today's MLOps scenario quiz · PDF #33

Interview topic: What is schema validation?

Training uses a corrected daily aggregate, while online inference uses a differently implemented real-time calculation. Offline quality looks strong but production quality is weak.

Which change most directly addresses this risk?

A. Compare only column names and ignore transformation logic.
B. Use future observations in training features to improve validation scores.
C. Increase model size without inspecting the features.
D. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
