---
date: 2029-06-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0842
---

Previous quiz answer — System Design · PDF #841
Topic: What is model serving architecture?
What should the team measure before selecting an optimization?

B. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Why: End-to-end latency includes more than model execution. Batching, concurrency and hardware choices affect throughput, tail latency, memory and startup differently. Measure the workload before changing serving settings.

Practical takeaway: Load-test realistic payload sizes, concurrency and cold starts; verify output quality after optimization.

Today's System Design scenario quiz · PDF #842

Interview topic: Explain ML training platform.

A training team compares configurations, but changes dataset splits between runs and selects the winner using repeated access to the final test set.

Which practice makes the comparison more trustworthy?

A. Tune repeatedly against the test set until the score is highest.
B. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.
C. Compare runs without recording their data splits.
D. Choose whichever run used the most accelerator time.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
