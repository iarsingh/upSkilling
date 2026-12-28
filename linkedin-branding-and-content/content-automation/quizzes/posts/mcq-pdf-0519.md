---
date: 2028-07-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0519
---

Previous quiz answer — Observability · PDF #518
Topic: Explain observability for ML systems.
Which addition most directly closes this visibility gap?

B. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's Observability scenario quiz · PDF #519

Interview topic: What is model monitoring?

An inference endpoint remains fast and available, but later labels show a sharp quality drop for one customer segment.

Which monitoring design would best expose this failure?

A. Measure only endpoint uptime.
B. Treat average training accuracy as a permanent production guarantee.
C. Collect infrastructure CPU metrics without linking predictions to outcomes.
D. Track delayed outcome quality and segment-level errors alongside latency, failures and data-health signals.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
