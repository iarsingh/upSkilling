---
date: 2028-07-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0504
---

Previous quiz answer — Observability · PDF #503
Topic: What is tracing overhead?
Which instrumentation change addresses the missing request path?

D. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.

Why: Distributed traces link spans through context propagation. Instrumentation needs consistent semantics, privacy controls and sampling. Sampling decisions affect which requests remain visible; tracing complements metrics and logs.

Practical takeaway: Send a known request through the full path and verify connected spans and timing boundaries.

Today's Observability scenario quiz · PDF #504

Interview topic: Explain service dependency mapping.

A request crosses three services, but each service creates an unrelated trace, making the slow dependency difficult to identify.

Which instrumentation change addresses the missing request path?

A. Record sensitive request bodies in every span by default.
B. Collect only host CPU data and infer the exact request path.
C. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.
D. Set every request to the same trace ID.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
