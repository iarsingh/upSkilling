---
date: 2027-01-28
slot: 02:00
format: mcq
status: scheduled
questionId: fde-08
---

Previous quiz answer — System Design
Which control most directly bounds this pressure?

B. A bounded connection pool with limited request concurrency and timeouts

Why: Bound the number of in-flight operations and how long callers can wait. A pool limits connections, but it must be paired with a bounded queue or admission control so requests do not accumulate indefinitely.

Practical takeaway: Monitor active connections, queue time and rejected work; consider separate budgets for expensive dashboard queries.

Today's FDE scenario quiz

You receive a customer CSV containing inconsistent identifiers and missing timestamps. The sponsor asks you to start model tuning immediately because the demo date is close.

What is the strongest next step?

A. Train first and ignore malformed rows silently
B. Infer every missing value without recording it
C. Measure and report data-quality issues, agree handling rules, and validate a clean workflow slice
D. Promise that a larger model will repair the source data

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
