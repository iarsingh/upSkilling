---
date: 2028-07-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0530
---

Previous quiz answer — Observability · PDF #529
Topic: What is observability maturity?
Which addition most directly closes this visibility gap?

B. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's Observability scenario quiz · PDF #530

Interview topic: Explain trace sampling.

A request crosses three services, but each service creates an unrelated trace, making the slow dependency difficult to identify.

Which instrumentation change addresses the missing request path?

A. Set every request to the same trace ID.
B. Collect only host CPU data and infer the exact request path.
C. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.
D. Record sensitive request bodies in every span by default.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
