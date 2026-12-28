---
date: 2030-07-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0508
---

Previous quiz answer — Observability · PDF #507
Topic: What is OpenSearch?
Which pipeline design better balances investigation and exposure?

B. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Why: Useful logging records actor, operation, time, outcome and correlation where appropriate. Data minimization, redaction, access control and retention reduce unnecessary exposure. Redaction must include exception and tracing paths, not only primary log calls.

Practical takeaway: Test representative sensitive payloads through the complete telemetry pipeline.

Today's Observability scenario quiz · PDF #508

Interview topic: Explain metrics retention.

Centralized logs help diagnose incidents, but unrestricted request-body capture is storing credentials and personal data.

Which pipeline design better balances investigation and exposure?

A. Collect every payload permanently because storage is inexpensive.
B. Base64-encode secrets and treat them as safely anonymized.
C. Delete all diagnostic metadata regardless of operational need.
D. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
