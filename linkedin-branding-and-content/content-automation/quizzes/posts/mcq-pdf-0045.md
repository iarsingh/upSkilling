---
date: 2027-08-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0045
---

Previous quiz answer — MLOps · PDF #44
Topic: What is KServe?
What should the team measure before selecting an optimization?

D. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Why: End-to-end latency includes more than model execution. Batching, concurrency and hardware choices affect throughput, tail latency, memory and startup differently. Measure the workload before changing serving settings.

Practical takeaway: Load-test realistic payload sizes, concurrency and cold starts; verify output quality after optimization.

Today's MLOps scenario quiz · PDF #45

Interview topic: Explain model governance.

An inference endpoint remains fast and available, but later labels show a sharp quality drop for one customer segment.

Which monitoring design would best expose this failure?

A. Collect infrastructure CPU metrics without linking predictions to outcomes.
B. Treat average training accuracy as a permanent production guarantee.
C. Measure only endpoint uptime.
D. Track delayed outcome quality and segment-level errors alongside latency, failures and data-health signals.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
