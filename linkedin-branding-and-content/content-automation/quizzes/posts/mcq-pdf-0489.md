---
date: 2028-06-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0489
---

Previous quiz answer — Observability · PDF #488
Topic: Explain high-cardinality metrics.
Which change most directly reduces this problem?

D. Remove unbounded identifiers from metric labels and retain request-level detail in appropriately controlled logs or traces.

Why: Each distinct label combination creates a time series. Request identifiers can produce effectively unbounded cardinality. Use bounded dimensions for metrics and control retention and sampling for detailed telemetry.

Practical takeaway: Estimate label-value combinations before adding a dimension to a high-volume metric.

Today's Observability scenario quiz · PDF #489

Interview topic: What is histogram metric?

A team averages the p99 latency values from several instances and calls the result the service-wide p99.

Which approach better estimates the aggregate latency distribution?

A. Aggregate compatible histogram bucket counts across instances and calculate a quantile with the required accuracy.
B. Ignore request counts when combining measurements.
C. Average instance quantiles and assume the result is always exact.
D. Use mean latency as an exact substitute for every percentile.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
