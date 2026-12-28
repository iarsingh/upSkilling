---
date: 2030-07-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0502
---

Previous quiz answer — Observability · PDF #501
Topic: What is Splunk?
Which pipeline design better balances investigation and exposure?

D. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Why: Useful logging records actor, operation, time, outcome and correlation where appropriate. Data minimization, redaction, access control and retention reduce unnecessary exposure. Redaction must include exception and tracing paths, not only primary log calls.

Practical takeaway: Test representative sensitive payloads through the complete telemetry pipeline.

Today's Observability scenario quiz · PDF #502

Interview topic: Explain distributed systems monitoring.

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Let every consumer write directly into another service’s database.
B. Split the application into more services without clarifying boundaries.
C. Treat unchanged JSON field names as proof of unchanged semantics.
D. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
