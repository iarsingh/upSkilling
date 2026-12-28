---
date: 2027-05-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0085
---

Previous quiz answer — MLOps · PDF #84
Topic: What is asynchronous inference?
What should the team measure before selecting an optimization?

A. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Why: End-to-end latency includes more than model execution. Batching, concurrency and hardware choices affect throughput, tail latency, memory and startup differently. Measure the workload before changing serving settings.

Practical takeaway: Load-test realistic payload sizes, concurrency and cold starts; verify output quality after optimization.

Today's MLOps scenario quiz · PDF #85

Interview topic: Explain streaming inference.

A multi-step data workflow fails after writing an output. A retry risks duplicating that output, and downstream steps cannot tell whether it is complete.

Which design best supports safe workflow recovery?

A. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.
B. Store all state only in the worker’s memory.
C. Restart every step blindly and overwrite unrelated runs.
D. Infer completion solely from the existence of an empty output folder.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
