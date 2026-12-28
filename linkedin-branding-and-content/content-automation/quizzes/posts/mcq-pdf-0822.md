---
date: 2032-07-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0822
---

Previous quiz answer — System Design · PDF #821
Topic: What is graceful degradation?
Which set of controls best limits the cascading impact?

D. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.

Why: Retries consume capacity and can multiply across layers. Timeouts bound waiting; bulkheads isolate resource use; circuit breakers can stop repeated calls to an unhealthy dependency. Fallbacks must have acceptable semantics.

Practical takeaway: Test a slow dependency and verify unrelated work retains enough capacity to meet its objective.

Today's System Design scenario quiz · PDF #822

Interview topic: Explain fallback strategies.

A slow dependency causes request threads and retry traffic to accumulate until otherwise healthy features become unavailable.

Which set of controls best limits the cascading impact?

A. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.
B. Increase timeouts without considering the caller’s deadline.
C. Use one unbounded shared worker pool for all dependencies.
D. Retry indefinitely in every service layer.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
