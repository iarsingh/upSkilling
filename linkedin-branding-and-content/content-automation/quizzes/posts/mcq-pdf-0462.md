---
date: 2028-05-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0462
---

Previous quiz answer — Observability · PDF #461
Topic: What is metric cardinality?
Which change most directly reduces this problem?

D. Remove unbounded identifiers from metric labels and retain request-level detail in appropriately controlled logs or traces.

Why: Each distinct label combination creates a time series. Request identifiers can produce effectively unbounded cardinality. Use bounded dimensions for metrics and control retention and sampling for detailed telemetry.

Practical takeaway: Estimate label-value combinations before adding a dimension to a high-volume metric.

Today's Observability scenario quiz · PDF #462

Interview topic: Explain Prometheus exporters.

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Add more copies of the same CPU graph.
B. Measure only whether the dashboard URL loads.
C. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.
D. Assume that healthy hosts imply correct application responses.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
