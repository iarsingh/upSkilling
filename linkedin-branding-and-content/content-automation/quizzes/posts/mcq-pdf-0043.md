---
date: 2027-03-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0043
---

Previous quiz answer — MLOps · PDF #42
Topic: What is BentoML?
What should the team measure before selecting an optimization?

C. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Why: End-to-end latency includes more than model execution. Batching, concurrency and hardware choices affect throughput, tail latency, memory and startup differently. Measure the workload before changing serving settings.

Practical takeaway: Load-test realistic payload sizes, concurrency and cold starts; verify output quality after optimization.

Today's MLOps scenario quiz · PDF #43

Interview topic: Explain Seldon Core.

An inference API meets average latency targets, but its p99 latency rises sharply when requests contain large payloads and the model is cold.

What should the team measure before selecting an optimization?

A. Choose an optimization solely from the model’s parameter count.
B. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.
C. Compare only average latency from a warm single-request test.
D. Increase batch size without measuring request deadlines.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
