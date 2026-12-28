---
date: 2030-08-31
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0527
---

Previous quiz answer — Observability · PDF #526
Topic: Explain distributed logging.
Which pipeline design better balances investigation and exposure?

C. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Why: Useful logging records actor, operation, time, outcome and correlation where appropriate. Data minimization, redaction, access control and retention reduce unnecessary exposure. Redaction must include exception and tracing paths, not only primary log calls.

Practical takeaway: Test representative sensitive payloads through the complete telemetry pipeline.

Today's Observability scenario quiz · PDF #527

Interview topic: What is telemetry data?

Centralized logs help diagnose incidents, but unrestricted request-body capture is storing credentials and personal data.

Which pipeline design better balances investigation and exposure?

A. Delete all diagnostic metadata regardless of operational need.
B. Base64-encode secrets and treat them as safely anonymized.
C. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.
D. Collect every payload permanently because storage is inexpensive.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
