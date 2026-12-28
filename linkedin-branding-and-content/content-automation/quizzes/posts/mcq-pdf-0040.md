---
date: 2027-03-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0040
---

Previous quiz answer — MLOps · PDF #39
Topic: What is MLflow Registry?
Which change most directly makes the release reproducible and traceable?

B. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #40

Interview topic: Explain TensorFlow Serving.

An inference API meets average latency targets, but its p99 latency rises sharply when requests contain large payloads and the model is cold.

What should the team measure before selecting an optimization?

A. Choose an optimization solely from the model’s parameter count.
B. Increase batch size without measuring request deadlines.
C. Compare only average latency from a warm single-request test.
D. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
