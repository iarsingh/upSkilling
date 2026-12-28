---
date: 2027-10-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0075
---

Previous quiz answer — MLOps · PDF #74
Topic: What is pruning in ML?
Which validation must accompany a compression experiment?

C. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.

Why: Quantization reduces numerical precision, while pruning removes selected weights or structure. Speedups depend on runtime and hardware support; both may affect prediction quality. Artifact size alone is insufficient evidence.

Practical takeaway: Keep a baseline model and compare per-segment quality before promoting a compressed version.

Today's MLOps scenario quiz · PDF #75

Interview topic: Explain distributed inference.

An inference API meets average latency targets, but its p99 latency rises sharply when requests contain large payloads and the model is cold.

What should the team measure before selecting an optimization?

A. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.
B. Increase batch size without measuring request deadlines.
C. Compare only average latency from a warm single-request test.
D. Choose an optimization solely from the model’s parameter count.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
