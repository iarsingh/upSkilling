---
date: 2028-05-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0454
---

Previous quiz answer — Observability · PDF #453
Topic: What are logs, metrics, and traces?
Which addition most directly closes this visibility gap?

D. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's Observability scenario quiz · PDF #454

Interview topic: Explain Prometheus.

During a platform review, the team needs collection and querying of labeled time-series metrics.

Which component or service most directly matches this requirement?

A. Jaeger
B. Prometheus
C. Loki
D. Grafana

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
