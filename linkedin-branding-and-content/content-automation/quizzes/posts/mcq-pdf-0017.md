---
date: 2027-03-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0017
---

Previous quiz answer — MLOps · PDF #16
Topic: Explain offline vs online features.
Which change most directly addresses this risk?

A. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Why: Training-serving skew can come from different transformations, time windows or data availability. A shared definition helps, but teams must also test point-in-time correctness, schema contracts and freshness.

Practical takeaway: Replay representative requests and compare the exact feature values used during training and serving.

Today's MLOps scenario quiz · PDF #17

Interview topic: What is batch inference?

An inference API meets average latency targets, but its p99 latency rises sharply when requests contain large payloads and the model is cold.

What should the team measure before selecting an optimization?

A. Compare only average latency from a warm single-request test.
B. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.
C. Increase batch size without measuring request deadlines.
D. Choose an optimization solely from the model’s parameter count.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
