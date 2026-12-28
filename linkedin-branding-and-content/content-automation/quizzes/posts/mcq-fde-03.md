---
date: 2027-01-08
slot: 02:00
format: mcq
status: scheduled
questionId: fde-03
---

Previous quiz answer — System Design
A message queue provides at-least-once delivery. What must a consumer expect?

B. Messages may be delivered more than once

Why: At-least-once delivery permits duplicates. Make side effects idempotent or deduplicate using a durable operation identifier, with atomic handling of the side effect and processing state where required.

Practical takeaway: State the failure mode and guarantee first, then measure whether the chosen mechanism provides it.

Today's FDE scenario quiz

A dispatch model recommends one queue, but experienced operators repeatedly choose another. Some overrides mention local policy changes; others contain no reason.

An operator repeatedly overrides a model recommendation. What is the most useful first response?

A. Disable the override control
B. Assume every override is correct
C. Ignore overrides until model retraining
D. Capture the reason and context, then review the disagreement with the operator

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
