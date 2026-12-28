---
date: 2030-03-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0460
---

Previous quiz answer — Observability · PDF #459
Topic: What is Jaeger?
Which component or service most directly matches this requirement?

B. Jaeger

Why: Jaeger fits this requirement because its role is analysis of distributed traces across instrumented services. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: A complete trace requires the application and transport path to propagate context correctly.

Today's Observability scenario quiz · PDF #460

Interview topic: Explain distributed tracing.

A request crosses three services, but each service creates an unrelated trace, making the slow dependency difficult to identify.

Which instrumentation change addresses the missing request path?

A. Collect only host CPU data and infer the exact request path.
B. Set every request to the same trace ID.
C. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.
D. Record sensitive request bodies in every span by default.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
