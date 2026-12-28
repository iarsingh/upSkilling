---
date: 2028-07-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0525
---

Previous quiz answer — Observability · PDF #524
Topic: Explain latency percentile.
Which approach better estimates the aggregate latency distribution?

D. Aggregate compatible histogram bucket counts across instances and calculate a quantile with the required accuracy.

Why: Quantiles generally cannot be averaged to obtain an aggregate quantile. Compatible histograms support aggregation before quantile estimation, with accuracy depending on bucket design. Measurement windows and label selection must align.

Practical takeaway: Validate bucket boundaries around the latency objective and document approximation limits.

Today's Observability scenario quiz · PDF #525

Interview topic: What is p99 latency?

A team averages the p99 latency values from several instances and calls the result the service-wide p99.

Which approach better estimates the aggregate latency distribution?

A. Ignore request counts when combining measurements.
B. Use mean latency as an exact substitute for every percentile.
C. Aggregate compatible histogram bucket counts across instances and calculate a quantile with the required accuracy.
D. Average instance quantiles and assume the result is always exact.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
