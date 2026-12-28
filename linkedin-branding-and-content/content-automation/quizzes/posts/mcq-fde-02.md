---
date: 2027-01-13
slot: 02:00
format: mcq
status: scheduled
questionId: fde-02
---

Previous quiz answer — System Design
Thousands of cached keys expire together and overwhelm the database. Which approach directly addresses this cache stampede?

C. Add expiration jitter and coalesce concurrent cache fills per key

Why: Jitter spreads expiration times. Request coalescing limits duplicate database work for the same missing key. Serving bounded stale data can provide additional protection where product requirements allow it.

Practical takeaway: State the failure mode and guarantee first, then measure whether the chosen mechanism provides it.

Today's FDE scenario quiz

You are piloting an assistant for an operations team. The original design updates customer records automatically, but security approves only read access for the pilot.

A proposed customer pilot requires a write permission that security will not approve. What is the best next step?

A. Ask an operator to share an admin password
B. Hide the write behind a manual script
C. Remove audit logging
D. Redesign a read-only or approval-gated pilot within the approved boundary

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
