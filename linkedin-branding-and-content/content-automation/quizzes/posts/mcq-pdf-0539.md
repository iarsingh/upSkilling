---
date: 2030-09-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0539
---

Previous quiz answer — Observability · PDF #538
Topic: Explain monitoring architecture.
Which addition most directly closes this visibility gap?

A. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's Observability scenario quiz · PDF #539

Interview topic: What is proactive monitoring?

An on-call engineer receives hundreds of pages for short spikes that do not require action, and misses a sustained customer-impacting failure.

Which change most directly improves paging usefulness?

A. Disable the entire monitoring system to eliminate noise.
B. Page every metric threshold breach with the same severity.
C. Escalate every informational log line to a production incident.
D. Page on actionable sustained symptoms tied to service objectives, with ownership, routing and suitable grouping.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
