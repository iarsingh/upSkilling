---
date: 2027-04-04
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-11
---

Previous quiz answer — DevSecOps
Which access model best supports the incident while preserving accountability?

B. A documented break-glass path with time-limited access, approval where feasible and complete audit logging

Why: An emergency path should be designed and tested before an incident. Use named identities, limited duration and scope, audit the actions and review them afterward. The approval path must account for real incident constraints.

Practical takeaway: Regularly test activation and expiry; an emergency credential that nobody can retrieve safely is not a recovery plan.

Today's System Design scenario quiz

A request fans out to five downstream services. Each call has a five-second timeout, and retries can make the total response time far exceed the client’s two-second deadline.

What is the best starting point for controlling total latency?

A. Increase every individual timeout
B. Propagate an end-to-end deadline and assign bounded downstream time and retry budgets
C. Retry each branch forever
D. Wait for every downstream result even after cancellation

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
