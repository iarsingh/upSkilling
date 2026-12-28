---
date: 2027-02-04
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-10
---

Previous quiz answer — DevSecOps
What additional control directly improves drift detection?

A. Run a scheduled read-only plan and alert on unexpected differences

Why: Scheduled plans compare managed configuration and current state to surface unexpected differences. Route findings to an owner, distinguish intended changes from drift and review remediation rather than blindly applying it.

Practical takeaway: Run drift checks with appropriate read access, protect state and avoid treating every difference as permission to overwrite production.

Today's System Design scenario quiz

Your team is adding a non-null column to a large table used by old and new application versions during a rolling deployment.

Which strategy best reduces compatibility risk?

A. Drop the old column first
B. Require every instance to switch at exactly the same instant
C. Use an expand-and-contract migration with compatible reads/writes and a staged backfill
D. Change the schema only on a developer laptop

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
