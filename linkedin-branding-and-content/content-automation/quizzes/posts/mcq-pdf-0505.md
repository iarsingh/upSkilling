---
date: 2030-07-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0505
---

Previous quiz answer — Observability · PDF #504
Topic: Explain service dependency mapping.
Which instrumentation change addresses the missing request path?

C. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.

Why: Distributed traces link spans through context propagation. Instrumentation needs consistent semantics, privacy controls and sampling. Sampling decisions affect which requests remain visible; tracing complements metrics and logs.

Practical takeaway: Send a known request through the full path and verify connected spans and timing boundaries.

Today's Observability scenario quiz · PDF #505

Interview topic: What is incident detection?

An on-call engineer receives hundreds of pages for short spikes that do not require action, and misses a sustained customer-impacting failure.

Which change most directly improves paging usefulness?

A. Disable the entire monitoring system to eliminate noise.
B. Escalate every informational log line to a production incident.
C. Page on actionable sustained symptoms tied to service objectives, with ownership, routing and suitable grouping.
D. Page every metric threshold breach with the same severity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
