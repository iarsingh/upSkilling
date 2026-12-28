---
date: 2032-04-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0785
---

Previous quiz answer — System Design · PDF #784
Topic: Explain caching.
Which combination directly reduces this cache-stampede risk?

A. Spread expirations with jitter and coalesce concurrent fills for the same key.

Why: Expiration jitter reduces synchronized misses, while request coalescing limits duplicate fill work. Bounded stale serving can help where permitted. Cache consistency, invalidation and source-of-truth ownership still require explicit design.

Practical takeaway: Load-test simultaneous misses and observe database request amplification.

Today's System Design scenario quiz · PDF #785

Interview topic: What is Redis?

Thousands of popular cache entries expire together. Requests miss the cache and overwhelm the database.

Which combination directly reduces this cache-stampede risk?

A. Spread expirations with jitter and coalesce concurrent fills for the same key.
B. Treat cached data as automatically fresh for all business operations.
C. Give every key the exact same expiration timestamp.
D. Retry every failed database call immediately.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
