---
date: 2028-07-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0503
---

Previous quiz answer — Observability · PDF #502
Topic: Explain distributed systems monitoring.
Which design practice most directly reduces this contract risk?

D. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's Observability scenario quiz · PDF #503

Interview topic: What is tracing overhead?

A request crosses three services, but each service creates an unrelated trace, making the slow dependency difficult to identify.

Which instrumentation change addresses the missing request path?

A. Set every request to the same trace ID.
B. Record sensitive request bodies in every span by default.
C. Collect only host CPU data and infer the exact request path.
D. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
