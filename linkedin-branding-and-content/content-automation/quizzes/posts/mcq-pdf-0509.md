---
date: 2030-07-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0509
---

Previous quiz answer — Observability · PDF #508
Topic: Explain metrics retention.
Which pipeline design better balances investigation and exposure?

D. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Why: Useful logging records actor, operation, time, outcome and correlation where appropriate. Data minimization, redaction, access control and retention reduce unnecessary exposure. Redaction must include exception and tracing paths, not only primary log calls.

Practical takeaway: Test representative sensitive payloads through the complete telemetry pipeline.

Today's Observability scenario quiz · PDF #509

Interview topic: What is capacity monitoring?

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.
B. Add more copies of the same CPU graph.
C. Assume that healthy hosts imply correct application responses.
D. Measure only whether the dashboard URL loads.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
