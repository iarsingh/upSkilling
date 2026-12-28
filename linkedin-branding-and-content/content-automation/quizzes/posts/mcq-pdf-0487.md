---
date: 2030-05-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0487
---

Previous quiz answer — Observability · PDF #486
Topic: Explain retention policies.
Which pipeline design better balances investigation and exposure?

B. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Why: Useful logging records actor, operation, time, outcome and correlation where appropriate. Data minimization, redaction, access control and retention reduce unnecessary exposure. Redaction must include exception and tracing paths, not only primary log calls.

Practical takeaway: Test representative sensitive payloads through the complete telemetry pipeline.

Today's Observability scenario quiz · PDF #487

Interview topic: What is log sampling?

A latency alert fires after a release. Several services show errors, but the team has not identified where requests begin to queue or which errors are downstream symptoms.

Which investigation is strongest?

A. Assume the service with the largest log volume must be the root cause.
B. Increase every timeout before locating the source of waiting.
C. Correlate request timing, dependency errors and release events across the affected path, while checking the quality and sampling of the evidence.
D. Compare unrelated time windows and treat correlation as proof.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
