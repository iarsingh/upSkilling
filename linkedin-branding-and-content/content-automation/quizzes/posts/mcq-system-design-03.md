---
date: 2027-01-07
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-03
---

Previous quiz answer — DevSecOps
A secret was committed to a repository and later deleted. What is the immediate priority?

C. Revoke or rotate the exposed secret and investigate its use

Why: Deleting the current file does not revoke the credential or remove existing copies. Revoke or rotate it promptly, inspect access logs, and then address repository history and prevention controls.

Practical takeaway: Turn the security decision into an enforced control and verify its behavior with a safe failure test.

Today's System Design scenario quiz

An order worker successfully writes a shipment request but crashes before acknowledging the message. After restart, the queue delivers the same order event again.

A message queue provides at-least-once delivery. What must a consumer expect?

A. Every message arrives exactly once
B. Messages may be delivered more than once
C. All messages arrive in global order
D. Failed messages are never retried

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
