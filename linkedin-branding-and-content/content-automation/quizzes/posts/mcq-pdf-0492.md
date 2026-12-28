---
date: 2028-06-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0492
---

Previous quiz answer — Observability · PDF #491
Topic: What is PromQL?
Which approach better estimates the aggregate latency distribution?

B. Aggregate compatible histogram bucket counts across instances and calculate a quantile with the required accuracy.

Why: Quantiles generally cannot be averaged to obtain an aggregate quantile. Compatible histograms support aggregation before quantile estimation, with accuracy depending on bucket design. Measurement windows and label selection must align.

Practical takeaway: Validate bucket boundaries around the latency objective and document approximation limits.

Today's Observability scenario quiz · PDF #492

Interview topic: Explain Grafana dashboards.

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Assume that healthy hosts imply correct application responses.
B. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.
C. Measure only whether the dashboard URL loads.
D. Add more copies of the same CPU graph.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
