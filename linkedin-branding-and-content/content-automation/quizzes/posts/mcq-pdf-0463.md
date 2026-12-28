---
date: 2030-04-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0463
---

Previous quiz answer — Observability · PDF #462
Topic: Explain Prometheus exporters.
Which addition most directly closes this visibility gap?

C. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's Observability scenario quiz · PDF #463

Interview topic: What is node exporter?

During a platform review, the team needs export of host operating-system and hardware metrics to Prometheus-compatible scrapers.

Which component or service most directly matches this requirement?

A. Prometheus
B. node_exporter
C. OpenTelemetry
D. Alertmanager

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
