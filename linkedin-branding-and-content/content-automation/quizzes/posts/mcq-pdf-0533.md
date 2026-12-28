---
date: 2030-09-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0533
---

Previous quiz answer — Observability · PDF #532
Topic: Explain long-term storage in Prometheus.
Which addition most directly closes this visibility gap?

C. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's Observability scenario quiz · PDF #533

Interview topic: What is Thanos?

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Assume that healthy hosts imply correct application responses.
B. Add more copies of the same CPU graph.
C. Measure only whether the dashboard URL loads.
D. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
