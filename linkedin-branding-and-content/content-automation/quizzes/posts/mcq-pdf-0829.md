---
date: 2029-05-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0829
---

Previous quiz answer — System Design · PDF #828
Topic: Explain bulkhead pattern.
Which set of controls best limits the cascading impact?

C. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.

Why: Retries consume capacity and can multiply across layers. Timeouts bound waiting; bulkheads isolate resource use; circuit breakers can stop repeated calls to an unhealthy dependency. Fallbacks must have acceptable semantics.

Practical takeaway: Test a slow dependency and verify unrelated work retains enough capacity to meet its objective.

Today's System Design scenario quiz · PDF #829

Interview topic: What is anti-corruption layer?

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.
B. Split the application into more services without clarifying boundaries.
C. Let every consumer write directly into another service’s database.
D. Treat unchanged JSON field names as proof of unchanged semantics.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
