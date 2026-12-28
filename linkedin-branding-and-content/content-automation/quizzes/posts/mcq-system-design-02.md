---
date: 2027-01-03
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-02
---

Previous quiz answer — DevSecOps
Which control directly checks whether a deployed image matches a specific expected build artifact?

B. Pin the image digest and verify its trusted signature or provenance

Why: A digest identifies immutable image content. A trusted signature or provenance policy adds evidence about who produced that artifact and how. The verification policy must reject untrusted artifacts.

Practical takeaway: Turn the security decision into an enforced control and verify its behavior with a safe failure test.

Today's System Design scenario quiz

A popular product catalogue caches entries for exactly ten minutes. A deployment warms thousands of keys at once; ten minutes later, database traffic spikes and requests time out.

Thousands of cached keys expire together and overwhelm the database. Which approach directly addresses this cache stampede?

A. Expire every key at midnight
B. Remove database connection limits
C. Add expiration jitter and coalesce concurrent cache fills per key
D. Retry every failed request immediately

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
