---
date: 2030-06-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0488
---

Previous quiz answer — Observability · PDF #487
Topic: What is log sampling?
Which investigation is strongest?

C. Correlate request timing, dependency errors and release events across the affected path, while checking the quality and sampling of the evidence.

Why: Temporal correlation helps form hypotheses but is not proof of causation. Trace the first failing or saturated boundary, check sampling blind spots and validate with a controlled change or reproduction where feasible.

Practical takeaway: Keep the hypothesis, supporting evidence and next discriminating test explicit during debugging.

Today's Observability scenario quiz · PDF #488

Interview topic: Explain high-cardinality metrics.

A metrics exporter adds a unique request ID as a label. Time-series count and monitoring storage costs grow rapidly.

Which change most directly reduces this problem?

A. Keep the labels and shorten dashboard titles.
B. Increase scrape frequency to reduce series count.
C. Add the user ID as another label on every metric.
D. Remove unbounded identifiers from metric labels and retain request-level detail in appropriately controlled logs or traces.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
