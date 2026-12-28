---
date: 2027-06-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0030
---

Previous quiz answer — MLOps · PDF #29
Topic: What is model latency?
What should the team measure before selecting an optimization?

A. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Why: End-to-end latency includes more than model execution. Batching, concurrency and hardware choices affect throughput, tail latency, memory and startup differently. Measure the workload before changing serving settings.

Practical takeaway: Load-test realistic payload sizes, concurrency and cold starts; verify output quality after optimization.

Today's MLOps scenario quiz · PDF #30

Interview topic: What is model throughput?

An inference API meets average latency targets, but its p99 latency rises sharply when requests contain large payloads and the model is cold.

What should the team measure before selecting an optimization?

A. Increase batch size without measuring request deadlines.
B. Choose an optimization solely from the model’s parameter count.
C. Compare only average latency from a warm single-request test.
D. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
