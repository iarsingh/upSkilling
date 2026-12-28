---
date: 2030-03-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0457
---

Previous quiz answer — Observability · PDF #456
Topic: Explain ELK stack.
Which pipeline design better balances investigation and exposure?

D. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Why: Useful logging records actor, operation, time, outcome and correlation where appropriate. Data minimization, redaction, access control and retention reduce unnecessary exposure. Redaction must include exception and tracing paths, not only primary log calls.

Practical takeaway: Test representative sensitive payloads through the complete telemetry pipeline.

Today's Observability scenario quiz · PDF #457

Interview topic: What is Loki?

During a platform review, the team needs log aggregation and querying with label-based indexing of log streams.

Which component or service most directly matches this requirement?

A. Filebeat
B. Kibana
C. Fluent Bit
D. Loki

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
