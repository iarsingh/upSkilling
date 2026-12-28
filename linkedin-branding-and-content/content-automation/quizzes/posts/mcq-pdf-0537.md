---
date: 2030-09-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0537
---

Previous quiz answer — Observability · PDF #536
Topic: Explain observability cost optimization.
Which addition most directly closes this visibility gap?

D. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's Observability scenario quiz · PDF #537

Interview topic: What are common monitoring failures?

An on-call engineer receives hundreds of pages for short spikes that do not require action, and misses a sustained customer-impacting failure.

Which change most directly improves paging usefulness?

A. Disable the entire monitoring system to eliminate noise.
B. Page on actionable sustained symptoms tied to service objectives, with ownership, routing and suitable grouping.
C. Escalate every informational log line to a production incident.
D. Page every metric threshold breach with the same severity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
