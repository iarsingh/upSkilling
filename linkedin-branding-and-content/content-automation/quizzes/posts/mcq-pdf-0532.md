---
date: 2028-07-30
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0532
---

Previous quiz answer — Observability · PDF #531
Topic: What is monitoring federation?
Which addition most directly closes this visibility gap?

A. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's Observability scenario quiz · PDF #532

Interview topic: Explain long-term storage in Prometheus.

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Measure only whether the dashboard URL loads.
B. Add more copies of the same CPU graph.
C. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.
D. Assume that healthy hosts imply correct application responses.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
