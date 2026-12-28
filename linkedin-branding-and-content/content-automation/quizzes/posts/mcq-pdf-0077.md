---
date: 2027-05-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0077
---

Previous quiz answer — MLOps · PDF #76
Topic: What is edge ML?
What should the team measure before selecting an optimization?

B. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Why: End-to-end latency includes more than model execution. Batching, concurrency and hardware choices affect throughput, tail latency, memory and startup differently. Measure the workload before changing serving settings.

Practical takeaway: Load-test realistic payload sizes, concurrency and cold starts; verify output quality after optimization.

Today's MLOps scenario quiz · PDF #77

Interview topic: Explain federated learning.

A training team compares configurations, but changes dataset splits between runs and selects the winner using repeated access to the final test set.

Which practice makes the comparison more trustworthy?

A. Compare runs without recording their data splits.
B. Choose whichever run used the most accelerator time.
C. Tune repeatedly against the test set until the score is highest.
D. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
