---
date: 2027-03-17
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-09
---

Previous quiz answer — DevSecOps
Which exception process is most defensible?

C. Document risk, compensating controls, an approving owner and an expiry with remediation tracking

Why: A reviewed exception should describe exposure and business need, identify an accountable approver, define compensating controls and expire. Track remediation and re-evaluate when conditions change. An exception is an explicit decision, not a bypass hidden in CI.

Practical takeaway: Make expired exceptions fail the gate, and verify the affected version and runtime exposure before claiming the risk is mitigated.

Today's System Design scenario quiz

A multi-tenant API uses one global request limit. One noisy tenant consumes it and healthy tenants receive throttling responses.

Which policy better protects tenant fairness?

A. Remove all limits
B. Use per-tenant budgets together with an overall service capacity limit
C. Give every tenant unlimited burst capacity
D. Retry throttled requests immediately inside the server

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
