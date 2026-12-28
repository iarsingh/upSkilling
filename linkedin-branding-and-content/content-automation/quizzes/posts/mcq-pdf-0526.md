---
date: 2028-07-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0526
---

Previous quiz answer — Observability · PDF #525
Topic: What is p99 latency?
Which approach better estimates the aggregate latency distribution?

C. Aggregate compatible histogram bucket counts across instances and calculate a quantile with the required accuracy.

Why: Quantiles generally cannot be averaged to obtain an aggregate quantile. Compatible histograms support aggregation before quantile estimation, with accuracy depending on bucket design. Measurement windows and label selection must align.

Practical takeaway: Validate bucket boundaries around the latency objective and document approximation limits.

Today's Observability scenario quiz · PDF #526

Interview topic: Explain distributed logging.

Centralized logs help diagnose incidents, but unrestricted request-body capture is storing credentials and personal data.

Which pipeline design better balances investigation and exposure?

A. Delete all diagnostic metadata regardless of operational need.
B. Base64-encode secrets and treat them as safely anonymized.
C. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.
D. Collect every payload permanently because storage is inexpensive.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
