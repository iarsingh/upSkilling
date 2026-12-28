---
date: 2030-06-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0499
---

Previous quiz answer — Observability · PDF #498
Topic: Explain APM.
Which instrumentation change addresses the missing request path?

B. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.

Why: Distributed traces link spans through context propagation. Instrumentation needs consistent semantics, privacy controls and sampling. Sampling decisions affect which requests remain visible; tracing complements metrics and logs.

Practical takeaway: Send a known request through the full path and verify connected spans and timing boundaries.

Today's Observability scenario quiz · PDF #499

Interview topic: What is Datadog?

A request crosses three services, but each service creates an unrelated trace, making the slow dependency difficult to identify.

Which instrumentation change addresses the missing request path?

A. Set every request to the same trace ID.
B. Collect only host CPU data and infer the exact request path.
C. Record sensitive request bodies in every span by default.
D. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
