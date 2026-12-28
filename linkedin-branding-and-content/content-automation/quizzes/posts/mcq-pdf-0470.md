---
date: 2028-05-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0470
---

Previous quiz answer — Observability · PDF #469
Topic: What is correlation ID?
Which instrumentation change addresses the missing request path?

B. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.

Why: Distributed traces link spans through context propagation. Instrumentation needs consistent semantics, privacy controls and sampling. Sampling decisions affect which requests remain visible; tracing complements metrics and logs.

Practical takeaway: Send a known request through the full path and verify connected spans and timing boundaries.

Today's Observability scenario quiz · PDF #470

Interview topic: Explain RED metrics.

A service is available by process checks, but users cannot complete checkout. The on-call team needs a meaningful reliability objective.

Which indicator best reflects the customer-facing failure?

A. The maximum number of dashboards created by the team.
B. Total log lines emitted per minute.
C. The proportion of eligible checkout attempts that complete correctly within the defined time bound.
D. Only the number of application processes running.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
