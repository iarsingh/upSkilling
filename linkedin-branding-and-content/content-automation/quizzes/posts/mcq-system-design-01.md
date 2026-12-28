---
date: 2026-12-30
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-01
---

Previous quiz answer — DevSecOps
A CI job deploys to a cloud account. Which change best reduces the risk from a leaked deployment credential?

B. Use workload identity federation with short-lived credentials and a narrowly scoped role

Why: Federated workload identity avoids storing a permanent cloud key. Scope the trust policy to the intended repository, branch or environment and grant only the deployment permissions required.

Practical takeaway: Turn the security decision into an enforced control and verify its behavior with a safe failure test.

Today's System Design scenario quiz

A checkout client sends a payment request. The payment succeeds, but the response is lost. The client retries while the original request may still be running.

A client retries a payment request after a timeout. How can the API prevent the same operation from creating two charges?

A. Increase the HTTP timeout only
B. Add more application replicas
C. Use an idempotency key with an atomic uniqueness check and a stored result
D. Disable all retries

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
