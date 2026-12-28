---
date: 2030-08-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0524
---

Previous quiz answer — Observability · PDF #523
Topic: What is uptime monitoring?
Which addition most directly closes this visibility gap?

A. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's Observability scenario quiz · PDF #524

Interview topic: Explain latency percentile.

A team averages the p99 latency values from several instances and calls the result the service-wide p99.

Which approach better estimates the aggregate latency distribution?

A. Average instance quantiles and assume the result is always exact.
B. Ignore request counts when combining measurements.
C. Use mean latency as an exact substitute for every percentile.
D. Aggregate compatible histogram bucket counts across instances and calculate a quantile with the required accuracy.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
