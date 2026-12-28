---
date: 2027-03-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0031
---

Previous quiz answer — MLOps · PDF #30
Topic: What is model throughput?
What should the team measure before selecting an optimization?

D. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Why: End-to-end latency includes more than model execution. Batching, concurrency and hardware choices affect throughput, tail latency, memory and startup differently. Measure the workload before changing serving settings.

Practical takeaway: Load-test realistic payload sizes, concurrency and cold starts; verify output quality after optimization.

Today's MLOps scenario quiz · PDF #31

Interview topic: What is feature drift?

A feature-distribution alert fires after a product launch. Ground-truth labels arrive a week later, and an upstream schema change was deployed yesterday.

What is the strongest first response?

A. Assume every input shift proves concept drift.
B. Check data and schema integrity, then assess distribution changes and available outcome metrics before retraining.
C. Ignore the alert until annual model review.
D. Retrain and promote a model solely because a drift statistic crossed a threshold.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
