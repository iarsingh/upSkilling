---
date: 2028-07-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0529
---

Previous quiz answer — Observability · PDF #528
Topic: Explain event correlation.
Which investigation is strongest?

A. Correlate request timing, dependency errors and release events across the affected path, while checking the quality and sampling of the evidence.

Why: Temporal correlation helps form hypotheses but is not proof of causation. Trace the first failing or saturated boundary, check sampling blind spots and validate with a controlled change or reproduction where feasible.

Practical takeaway: Keep the hypothesis, supporting evidence and next discriminating test explicit during debugging.

Today's Observability scenario quiz · PDF #529

Interview topic: What is observability maturity?

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Add more copies of the same CPU graph.
B. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.
C. Measure only whether the dashboard URL loads.
D. Assume that healthy hosts imply correct application responses.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
