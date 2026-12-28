---
date: 2027-03-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0019
---

Previous quiz answer — MLOps · PDF #18
Topic: What is real-time inference?
What should the team measure before selecting an optimization?

C. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Why: End-to-end latency includes more than model execution. Batching, concurrency and hardware choices affect throughput, tail latency, memory and startup differently. Measure the workload before changing serving settings.

Practical takeaway: Load-test realistic payload sizes, concurrency and cold starts; verify output quality after optimization.

Today's MLOps scenario quiz · PDF #19

Interview topic: Explain shadow deployment in ML.

A team needs a node-local telemetry agent to run once on every eligible Kubernetes node, including nodes added later.

Which workload controller is the best fit?

A. A DaemonSet targeting the eligible nodes.
B. A CronJob that runs once a week.
C. A StatefulSet chosen only for stable storage identity.
D. A single fixed-replica Job for the entire cluster.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
