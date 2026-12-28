---
date: 2029-04-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0782
---

Previous quiz answer — System Design · PDF #781
Topic: What is circuit breaker?
Which set of controls best limits the cascading impact?

D. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.

Why: Retries consume capacity and can multiply across layers. Timeouts bound waiting; bulkheads isolate resource use; circuit breakers can stop repeated calls to an unhealthy dependency. Fallbacks must have acceptable semantics.

Practical takeaway: Test a slow dependency and verify unrelated work retains enough capacity to meet its objective.

Today's System Design scenario quiz · PDF #782

Interview topic: Explain retry mechanisms.

A slow dependency causes request threads and retry traffic to accumulate until otherwise healthy features become unavailable.

Which set of controls best limits the cascading impact?

A. Retry indefinitely in every service layer.
B. Use one unbounded shared worker pool for all dependencies.
C. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.
D. Increase timeouts without considering the caller’s deadline.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
