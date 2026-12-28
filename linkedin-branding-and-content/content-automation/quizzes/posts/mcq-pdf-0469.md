---
date: 2030-04-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0469
---

Previous quiz answer — Observability · PDF #468
Topic: Explain centralized logging.
Which pipeline design better balances investigation and exposure?

C. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Why: Useful logging records actor, operation, time, outcome and correlation where appropriate. Data minimization, redaction, access control and retention reduce unnecessary exposure. Redaction must include exception and tracing paths, not only primary log calls.

Practical takeaway: Test representative sensitive payloads through the complete telemetry pipeline.

Today's Observability scenario quiz · PDF #469

Interview topic: What is correlation ID?

A request crosses three services, but each service creates an unrelated trace, making the slow dependency difficult to identify.

Which instrumentation change addresses the missing request path?

A. Set every request to the same trace ID.
B. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.
C. Collect only host CPU data and infer the exact request path.
D. Record sensitive request bodies in every span by default.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
