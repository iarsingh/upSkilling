---
date: 2028-05-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0468
---

Previous quiz answer — Observability · PDF #467
Topic: What is log aggregation?
Which investigation is strongest?

B. Correlate request timing, dependency errors and release events across the affected path, while checking the quality and sampling of the evidence.

Why: Temporal correlation helps form hypotheses but is not proof of causation. Trace the first failing or saturated boundary, check sampling blind spots and validate with a controlled change or reproduction where feasible.

Practical takeaway: Keep the hypothesis, supporting evidence and next discriminating test explicit during debugging.

Today's Observability scenario quiz · PDF #468

Interview topic: Explain centralized logging.

Centralized logs help diagnose incidents, but unrestricted request-body capture is storing credentials and personal data.

Which pipeline design better balances investigation and exposure?

A. Collect every payload permanently because storage is inexpensive.
B. Base64-encode secrets and treat them as safely anonymized.
C. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.
D. Delete all diagnostic metadata regardless of operational need.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
