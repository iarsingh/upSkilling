---
date: 2030-06-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0500
---

Previous quiz answer — Observability · PDF #499
Topic: What is Datadog?
Which instrumentation change addresses the missing request path?

D. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.

Why: Distributed traces link spans through context propagation. Instrumentation needs consistent semantics, privacy controls and sampling. Sampling decisions affect which requests remain visible; tracing complements metrics and logs.

Practical takeaway: Send a known request through the full path and verify connected spans and timing boundaries.

Today's Observability scenario quiz · PDF #500

Interview topic: Explain New Relic.

A request crosses three services, but each service creates an unrelated trace, making the slow dependency difficult to identify.

Which instrumentation change addresses the missing request path?

A. Collect only host CPU data and infer the exact request path.
B. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.
C. Set every request to the same trace ID.
D. Record sensitive request bodies in every span by default.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
