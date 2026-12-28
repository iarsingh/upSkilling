---
date: 2027-08-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0048
---

Previous quiz answer — MLOps · PDF #47
Topic: What is model lineage?
Which change most directly makes the release reproducible and traceable?

D. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #48

Interview topic: Explain feature importance.

An inference endpoint remains fast and available, but later labels show a sharp quality drop for one customer segment.

Which monitoring design would best expose this failure?

A. Measure only endpoint uptime.
B. Track delayed outcome quality and segment-level errors alongside latency, failures and data-health signals.
C. Collect infrastructure CPU metrics without linking predictions to outcomes.
D. Treat average training accuracy as a permanent production guarantee.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
