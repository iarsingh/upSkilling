---
date: 2028-06-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0491
---

Previous quiz answer — Observability · PDF #490
Topic: Explain summary metric.
Which approach better estimates the aggregate latency distribution?

C. Aggregate compatible histogram bucket counts across instances and calculate a quantile with the required accuracy.

Why: Quantiles generally cannot be averaged to obtain an aggregate quantile. Compatible histograms support aggregation before quantile estimation, with accuracy depending on bucket design. Measurement windows and label selection must align.

Practical takeaway: Validate bucket boundaries around the latency objective and document approximation limits.

Today's Observability scenario quiz · PDF #491

Interview topic: What is PromQL?

A team averages the p99 latency values from several instances and calls the result the service-wide p99.

Which approach better estimates the aggregate latency distribution?

A. Use mean latency as an exact substitute for every percentile.
B. Aggregate compatible histogram bucket counts across instances and calculate a quantile with the required accuracy.
C. Ignore request counts when combining measurements.
D. Average instance quantiles and assume the result is always exact.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
