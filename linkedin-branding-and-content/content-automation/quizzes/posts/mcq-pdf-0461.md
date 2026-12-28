---
date: 2028-05-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0461
---

Previous quiz answer — Observability · PDF #460
Topic: Explain distributed tracing.
Which instrumentation change addresses the missing request path?

C. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.

Why: Distributed traces link spans through context propagation. Instrumentation needs consistent semantics, privacy controls and sampling. Sampling decisions affect which requests remain visible; tracing complements metrics and logs.

Practical takeaway: Send a known request through the full path and verify connected spans and timing boundaries.

Today's Observability scenario quiz · PDF #461

Interview topic: What is metric cardinality?

A metrics exporter adds a unique request ID as a label. Time-series count and monitoring storage costs grow rapidly.

Which change most directly reduces this problem?

A. Increase scrape frequency to reduce series count.
B. Keep the labels and shorten dashboard titles.
C. Add the user ID as another label on every metric.
D. Remove unbounded identifiers from metric labels and retain request-level detail in appropriately controlled logs or traces.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
