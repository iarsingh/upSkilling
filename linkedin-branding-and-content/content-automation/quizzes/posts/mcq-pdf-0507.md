---
date: 2030-07-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0507
---

Previous quiz answer — Observability · PDF #506
Topic: Explain observability pipeline.
Which pipeline design better balances investigation and exposure?

A. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Why: Useful logging records actor, operation, time, outcome and correlation where appropriate. Data minimization, redaction, access control and retention reduce unnecessary exposure. Redaction must include exception and tracing paths, not only primary log calls.

Practical takeaway: Test representative sensitive payloads through the complete telemetry pipeline.

Today's Observability scenario quiz · PDF #507

Interview topic: What is OpenSearch?

Centralized logs help diagnose incidents, but unrestricted request-body capture is storing credentials and personal data.

Which pipeline design better balances investigation and exposure?

A. Base64-encode secrets and treat them as safely anonymized.
B. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.
C. Delete all diagnostic metadata regardless of operational need.
D. Collect every payload permanently because storage is inexpensive.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
