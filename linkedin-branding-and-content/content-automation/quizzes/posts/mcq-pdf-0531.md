---
date: 2028-07-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0531
---

Previous quiz answer — Observability · PDF #530
Topic: Explain trace sampling.
Which instrumentation change addresses the missing request path?

C. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.

Why: Distributed traces link spans through context propagation. Instrumentation needs consistent semantics, privacy controls and sampling. Sampling decisions affect which requests remain visible; tracing complements metrics and logs.

Practical takeaway: Send a known request through the full path and verify connected spans and timing boundaries.

Today's Observability scenario quiz · PDF #531

Interview topic: What is monitoring federation?

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.
B. Assume that healthy hosts imply correct application responses.
C. Measure only whether the dashboard URL loads.
D. Add more copies of the same CPU graph.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
