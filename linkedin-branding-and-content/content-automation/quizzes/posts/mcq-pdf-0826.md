---
date: 2032-07-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0826
---

Previous quiz answer — System Design · PDF #825
Topic: What is workload isolation?
Which set of controls best limits the cascading impact?

D. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.

Why: Retries consume capacity and can multiply across layers. Timeouts bound waiting; bulkheads isolate resource use; circuit breakers can stop repeated calls to an unhealthy dependency. Fallbacks must have acceptable semantics.

Practical takeaway: Test a slow dependency and verify unrelated work retains enough capacity to meet its objective.

Today's System Design scenario quiz · PDF #826

Interview topic: Explain platform reliability.

A customer-facing service is failing during a recent release. Several engineers start changing unrelated settings, and nobody owns communication or the recovery decision.

Which incident response is strongest?

A. Let all responders independently change production without coordination.
B. Delay mitigation until one engineer proves the complete root cause.
C. Assign incident roles, assess impact, coordinate a safe mitigation, and preserve a timeline for follow-up learning.
D. Treat finding one person to blame as the incident’s success criterion.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
