---
date: 2032-04-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0783
---

Previous quiz answer — System Design · PDF #782
Topic: Explain retry mechanisms.
Which set of controls best limits the cascading impact?

C. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.

Why: Retries consume capacity and can multiply across layers. Timeouts bound waiting; bulkheads isolate resource use; circuit breakers can stop repeated calls to an unhealthy dependency. Fallbacks must have acceptable semantics.

Practical takeaway: Test a slow dependency and verify unrelated work retains enough capacity to meet its objective.

Today's System Design scenario quiz · PDF #783

Interview topic: What is rate limiting?

A noisy tenant consumes most request capacity. A global request limit prevents overload but also rejects healthy tenants.

Which policy better protects fairness and total capacity?

A. Combine trusted per-tenant limits with an overall service-capacity limit and defined burst behavior.
B. Use only a client-supplied arbitrary tenant name as the trust boundary.
C. Retry throttled requests immediately without respecting the response policy.
D. Remove the overall limit whenever one tenant is throttled.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
