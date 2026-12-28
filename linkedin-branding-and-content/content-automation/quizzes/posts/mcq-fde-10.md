---
date: 2027-03-28
slot: 02:00
format: mcq
status: scheduled
questionId: fde-10
---

Previous quiz answer — System Design
Which strategy best reduces compatibility risk?

C. Use an expand-and-contract migration with compatible reads/writes and a staged backfill

Why: Introduce a compatible schema change, deploy code that tolerates the transition, backfill safely and verify results before enforcing constraints or removing old paths. Specific database locking and DDL behavior must be checked for the database in use.

Practical takeaway: Design rollback compatibility and observe backfill load; a successful migration on an empty database does not establish production safety.

Today's FDE scenario quiz

Your customer wants the assistant to write approved recommendations back into a vendor system. The vendor sometimes times out after accepting a write.

What should be part of the design before enabling write-back?

A. A retry loop with unlimited attempts
B. An operation identifier, authorization and approval checks, audit evidence and a reconciliation path
C. A shared admin account and no logs
D. A rule that every timeout means the write failed

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
