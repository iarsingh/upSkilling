---
date: 2028-07-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0520
---

Previous quiz answer — Observability · PDF #519
Topic: What is model monitoring?
Which monitoring design would best expose this failure?

D. Track delayed outcome quality and segment-level errors alongside latency, failures and data-health signals.

Why: System health and predictive quality are different dimensions. Join predictions to trustworthy outcomes where permitted and examine relevant segments. Explainability and fairness reviews need domain context and do not replace performance evaluation.

Practical takeaway: Define owners and safe fallback actions for both service-health and prediction-quality alerts.

Today's Observability scenario quiz · PDF #520

Interview topic: Explain drift alerting.

An on-call engineer receives hundreds of pages for short spikes that do not require action, and misses a sustained customer-impacting failure.

Which change most directly improves paging usefulness?

A. Escalate every informational log line to a production incident.
B. Page every metric threshold breach with the same severity.
C. Disable the entire monitoring system to eliminate noise.
D. Page on actionable sustained symptoms tied to service objectives, with ownership, routing and suitable grouping.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
