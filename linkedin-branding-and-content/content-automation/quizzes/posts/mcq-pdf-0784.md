---
date: 2032-04-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0784
---

Previous quiz answer — System Design · PDF #783
Topic: What is rate limiting?
Which policy better protects fairness and total capacity?

A. Combine trusted per-tenant limits with an overall service-capacity limit and defined burst behavior.

Why: Per-tenant limits isolate demand, while a global limit protects shared capacity. Choose burst allowance, enforcement consistency and failure behavior deliberately. Bind the key to a trusted identity rather than uncontrolled user input.

Practical takeaway: Monitor accepted and rejected requests by tenant and test distributed enforcement behavior.

Today's System Design scenario quiz · PDF #784

Interview topic: Explain caching.

Thousands of popular cache entries expire together. Requests miss the cache and overwhelm the database.

Which combination directly reduces this cache-stampede risk?

A. Spread expirations with jitter and coalesce concurrent fills for the same key.
B. Treat cached data as automatically fresh for all business operations.
C. Retry every failed database call immediately.
D. Give every key the exact same expiration timestamp.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
