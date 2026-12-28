---
date: 2027-02-17
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-06
---

Previous quiz answer — DevSecOps
A deployment fails a required security policy check. Which pipeline behavior makes the guardrail effective?

B. Block promotion and provide the violated rule and remediation details

Why: An enforced guardrail blocks noncompliant promotion and makes the reason actionable. Any exception path should be explicit, authorized, auditable and time-bounded.

Practical takeaway: Turn the security decision into an enforced control and verify its behavior with a safe failure test.

Today's System Design scenario quiz

An upstream outage causes thousands of clients to retry at the same one-second interval. The service briefly recovers, then collapses under the synchronized retries.

Why is exponential backoff commonly combined with jitter for retries?

A. To guarantee exactly-once execution
B. To eliminate all failed requests
C. To replace idempotency
D. To spread retry traffic and reduce synchronized retry spikes

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
