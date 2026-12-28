---
date: 2030-07-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0506
---

Previous quiz answer — Observability · PDF #505
Topic: What is incident detection?
Which change most directly improves paging usefulness?

C. Page on actionable sustained symptoms tied to service objectives, with ownership, routing and suitable grouping.

Why: Alerts should drive a concrete action. Duration, grouping, suppression and severity can reduce noise, but must not hide genuine failures. Test routing and keep a documented runbook and accountable owner.

Practical takeaway: Review whether each page led to an action; remove or redesign pages that repeatedly do not.

Today's Observability scenario quiz · PDF #506

Interview topic: Explain observability pipeline.

Centralized logs help diagnose incidents, but unrestricted request-body capture is storing credentials and personal data.

Which pipeline design better balances investigation and exposure?

A. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.
B. Delete all diagnostic metadata regardless of operational need.
C. Base64-encode secrets and treat them as safely anonymized.
D. Collect every payload permanently because storage is inexpensive.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
