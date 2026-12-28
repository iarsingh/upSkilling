---
date: 2027-11-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0096
---

Previous quiz answer — MLOps · PDF #95
Topic: Explain model retraining triggers.
Which practice makes the comparison more trustworthy?

C. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.

Why: Changing splits confounds comparisons, and repeated test-set tuning leaks evaluation information into selection. Record configurations and resource use; assess scalability separately from statistical validity.

Practical takeaway: Keep the training recipe, data split, evaluation protocol and accelerator configuration in the experiment record.

Today's MLOps scenario quiz · PDF #96

Interview topic: What are SLA/SLO/SLI in ML systems?

An inference endpoint remains fast and available, but later labels show a sharp quality drop for one customer segment.

Which monitoring design would best expose this failure?

A. Measure only endpoint uptime.
B. Collect infrastructure CPU metrics without linking predictions to outcomes.
C. Track delayed outcome quality and segment-level errors alongside latency, failures and data-health signals.
D. Treat average training accuracy as a permanent production guarantee.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
