---
date: 2027-02-07
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-05
---

Previous quiz answer — DevSecOps
What is the safest general starting point for a CI deployment role?

B. Only the resource actions and scope required for that deployment

Why: Apply least privilege to actions, resources and trust conditions. Separate environments where appropriate and expand access only for demonstrated requirements.

Practical takeaway: Turn the security decision into an enforced control and verify its behavior with a safe failure test.

Today's System Design scenario quiz

A user changes their display name and sees the old name immediately after a successful save. Writes go to the primary database, but profile reads are load-balanced across asynchronous replicas.

A user updates a profile and immediately reads it from a lagging replica. Which behavior can occur?

A. The replica must return the latest write
B. The update is automatically rolled back
C. The read can return the previous value
D. The database must reject every read

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
