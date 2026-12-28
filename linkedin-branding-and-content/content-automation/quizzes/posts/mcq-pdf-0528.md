---
date: 2028-07-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0528
---

Previous quiz answer — Observability · PDF #527
Topic: What is telemetry data?
Which pipeline design better balances investigation and exposure?

C. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Why: Useful logging records actor, operation, time, outcome and correlation where appropriate. Data minimization, redaction, access control and retention reduce unnecessary exposure. Redaction must include exception and tracing paths, not only primary log calls.

Practical takeaway: Test representative sensitive payloads through the complete telemetry pipeline.

Today's Observability scenario quiz · PDF #528

Interview topic: Explain event correlation.

A latency alert fires after a release. Several services show errors, but the team has not identified where requests begin to queue or which errors are downstream symptoms.

Which investigation is strongest?

A. Correlate request timing, dependency errors and release events across the affected path, while checking the quality and sampling of the evidence.
B. Compare unrelated time windows and treat correlation as proof.
C. Assume the service with the largest log volume must be the root cause.
D. Increase every timeout before locating the source of waiting.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
