---
date: 2030-09-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0538
---

Previous quiz answer — Observability · PDF #537
Topic: What are common monitoring failures?
Which change most directly improves paging usefulness?

B. Page on actionable sustained symptoms tied to service objectives, with ownership, routing and suitable grouping.

Why: Alerts should drive a concrete action. Duration, grouping, suppression and severity can reduce noise, but must not hide genuine failures. Test routing and keep a documented runbook and accountable owner.

Practical takeaway: Review whether each page led to an action; remove or redesign pages that repeatedly do not.

Today's Observability scenario quiz · PDF #538

Interview topic: Explain monitoring architecture.

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.
B. Assume that healthy hosts imply correct application responses.
C. Add more copies of the same CPU graph.
D. Measure only whether the dashboard URL loads.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
