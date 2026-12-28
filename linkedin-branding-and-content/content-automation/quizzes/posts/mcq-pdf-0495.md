---
date: 2030-06-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0495
---

Previous quiz answer — Observability · PDF #494
Topic: Explain alert tuning.
Which change most directly improves paging usefulness?

D. Page on actionable sustained symptoms tied to service objectives, with ownership, routing and suitable grouping.

Why: Alerts should drive a concrete action. Duration, grouping, suppression and severity can reduce noise, but must not hide genuine failures. Test routing and keep a documented runbook and accountable owner.

Practical takeaway: Review whether each page led to an action; remove or redesign pages that repeatedly do not.

Today's Observability scenario quiz · PDF #495

Interview topic: What is anomaly detection?

A latency alert fires after a release. Several services show errors, but the team has not identified where requests begin to queue or which errors are downstream symptoms.

Which investigation is strongest?

A. Compare unrelated time windows and treat correlation as proof.
B. Assume the service with the largest log volume must be the root cause.
C. Correlate request timing, dependency errors and release events across the affected path, while checking the quality and sampling of the evidence.
D. Increase every timeout before locating the source of waiting.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
