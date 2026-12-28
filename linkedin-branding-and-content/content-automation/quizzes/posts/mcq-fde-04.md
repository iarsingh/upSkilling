---
date: 2027-01-12
slot: 02:00
format: mcq
status: scheduled
questionId: fde-04
---

Previous quiz answer — System Design
A service receives repeated failures from an unavailable dependency. What does a circuit breaker primarily do?

D. Temporarily stop calls after a failure threshold and later probe recovery

Why: An open circuit fails calls quickly rather than repeatedly waiting on an unhealthy dependency. A half-open state permits recovery probes. Timeouts, retry budgets and fallback behavior still need separate design.

Practical takeaway: State the failure mode and guarantee first, then measure whether the chosen mechanism provides it.

Today's FDE scenario quiz

A finance sponsor wants an executive summary and an operations lead wants exception routing. You have one week, one engineer and no agreed success criterion.

Two customer stakeholders want different features in a one-week pilot. What should the FDE propose?

A. One agreed workflow slice with an owner, success metric and explicit exclusions
B. Both features with no scope limit
C. A platform rewrite
D. The feature requested by the loudest stakeholder

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
