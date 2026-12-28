---
date: 2029-06-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0843
---

Previous quiz answer — System Design · PDF #842
Topic: Explain ML training platform.
Which practice makes the comparison more trustworthy?

B. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.

Why: Changing splits confounds comparisons, and repeated test-set tuning leaks evaluation information into selection. Record configurations and resource use; assess scalability separately from statistical validity.

Practical takeaway: Keep the training recipe, data split, evaluation protocol and accelerator configuration in the experiment record.

Today's System Design scenario quiz · PDF #843

Interview topic: What is inference gateway?

An inference API meets average latency targets, but its p99 latency rises sharply when requests contain large payloads and the model is cold.

What should the team measure before selecting an optimization?

A. Choose an optimization solely from the model’s parameter count.
B. Compare only average latency from a warm single-request test.
C. Increase batch size without measuring request deadlines.
D. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
