---
date: 2030-05-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0481
---

Previous quiz answer — Observability · PDF #480
Topic: Explain tracing context propagation.
Which instrumentation change addresses the missing request path?

D. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.

Why: Distributed traces link spans through context propagation. Instrumentation needs consistent semantics, privacy controls and sampling. Sampling decisions affect which requests remain visible; tracing complements metrics and logs.

Practical takeaway: Send a known request through the full path and verify connected spans and timing boundaries.

Today's Observability scenario quiz · PDF #481

Interview topic: What is Fluentd?

During a platform review, the team needs collection, transformation and routing of event logs through a configurable pipeline.

Which component or service most directly matches this requirement?

A. Fluentd
B. Prometheus
C. Filebeat
D. Kibana

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
