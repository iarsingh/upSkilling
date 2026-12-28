---
date: 2027-01-20
slot: 02:00
format: mcq
status: scheduled
questionId: fde-06
---

Previous quiz answer — System Design
Why is exponential backoff commonly combined with jitter for retries?

D. To spread retry traffic and reduce synchronized retry spikes

Why: Backoff reduces retry frequency; jitter spreads retries across time. Also bound attempts and total elapsed time, respect retryable error semantics, and protect non-idempotent operations.

Practical takeaway: State the failure mode and guarantee first, then measure whether the chosen mechanism provides it.

Today's FDE scenario quiz

Your pilot works while you are on the call. Next week another team must operate it, but the deployment uses your personal access and recovery steps are undocumented.

A customer pilot works in a demo. What is the most important next step before calling it an operational handoff?

A. Assign ownership and validate runbooks, monitoring, access and recovery with the receiving team
B. Remove the logs to reduce cost
C. Declare success based only on model accuracy
D. Leave the deployment under a personal account

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
