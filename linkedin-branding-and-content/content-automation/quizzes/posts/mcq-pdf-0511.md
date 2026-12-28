---
date: 2028-07-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0511
---

Previous quiz answer — Observability · PDF #510
Topic: Explain performance baselining.
Which addition most directly closes this visibility gap?

A. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's Observability scenario quiz · PDF #511

Interview topic: What is dashboard sprawl?

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Add more copies of the same CPU graph.
B. Assume that healthy hosts imply correct application responses.
C. Measure only whether the dashboard URL loads.
D. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
