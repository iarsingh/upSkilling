---
date: 2027-03-07
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-08
---

Previous quiz answer — DevSecOps
What should you change first?

C. Run untrusted code in an isolated job without deployment secrets or privileged access

Why: Separate untrusted validation from trusted release jobs. Do not expose secrets or privileged execution to code controlled by a fork. Review trust transitions, workflow triggers and artifact handling before promoting untrusted outputs.

Practical takeaway: A secret masked in logs can still be exfiltrated by a script; control access at the job boundary.

Today's System Design scenario quiz

A dashboard launches 500 database queries concurrently from one application instance. During a spike, the database connection limit is exhausted and unrelated requests fail.

Which control most directly bounds this pressure?

A. An unlimited connection pool
B. A bounded connection pool with limited request concurrency and timeouts
C. More retries without delay
D. A larger JSON response buffer

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
