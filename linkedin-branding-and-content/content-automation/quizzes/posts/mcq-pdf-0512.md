---
date: 2030-07-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0512
---

Previous quiz answer — Observability · PDF #511
Topic: What is dashboard sprawl?
Which addition most directly closes this visibility gap?

D. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's Observability scenario quiz · PDF #512

Interview topic: Explain SRE monitoring strategy.

A service is available by process checks, but users cannot complete checkout. The on-call team needs a meaningful reliability objective.

Which indicator best reflects the customer-facing failure?

A. The proportion of eligible checkout attempts that complete correctly within the defined time bound.
B. Only the number of application processes running.
C. The maximum number of dashboards created by the team.
D. Total log lines emitted per minute.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
