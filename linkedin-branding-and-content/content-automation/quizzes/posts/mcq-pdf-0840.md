---
date: 2029-06-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0840
---

Previous quiz answer — System Design · PDF #839
Topic: What is feature store architecture?
Which change most directly addresses this risk?

B. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Why: Training-serving skew can come from different transformations, time windows or data availability. A shared definition helps, but teams must also test point-in-time correctness, schema contracts and freshness.

Practical takeaway: Replay representative requests and compare the exact feature values used during training and serving.

Today's System Design scenario quiz · PDF #840

Interview topic: Explain real-time inference design.

An inference API meets average latency targets, but its p99 latency rises sharply when requests contain large payloads and the model is cold.

What should the team measure before selecting an optimization?

A. Choose an optimization solely from the model’s parameter count.
B. Increase batch size without measuring request deadlines.
C. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.
D. Compare only average latency from a warm single-request test.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
