---
date: 2027-01-23
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-07
---

Previous quiz answer — DevSecOps
Which change most directly reduces its access if the workload is compromised?

B. Create a dedicated service account with narrowly scoped permissions for the required resource

Why: A dedicated identity creates a clear access boundary. Grant only required verbs and resources, limit scope, and verify that requests for unrelated secrets are denied. Review whether the application needs Kubernetes API access at all.

Practical takeaway: Test both an allowed read and a denied read; a successful deployment alone does not prove least privilege.

Today's System Design scenario quiz

Your order API must commit an order row and emit an event. A crash after the database commit but before publishing leaves downstream inventory unaware of the order.

Which pattern closes this database-to-event consistency gap?

A. Publish only to an in-memory list
B. Write an outbox entry in the same database transaction and relay it asynchronously
C. Retry the entire checkout without an operation identifier
D. Increase the HTTP timeout

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
