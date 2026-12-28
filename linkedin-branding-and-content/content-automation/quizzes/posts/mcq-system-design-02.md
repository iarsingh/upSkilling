---
date: 2027-01-10
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-02
---

Previous quiz answer — DevSecOps
Which control directly checks whether a deployed image matches a specific expected build artifact?

B. Pin the image digest and verify its trusted signature or provenance

Why: A digest identifies immutable image content. A trusted signature or provenance policy adds evidence about who produced that artifact and how. The verification policy must reject untrusted artifacts.

Today's System Design quiz
Thousands of cached keys expire together and overwhelm the database. Which approach directly addresses this cache stampede?

A. Expire every key at midnight
B. Remove database connection limits
C. Add expiration jitter and coalesce concurrent cache fills per key
D. Retry every failed request immediately

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
