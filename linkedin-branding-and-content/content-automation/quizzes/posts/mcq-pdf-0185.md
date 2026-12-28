---
date: 2027-08-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0185
---

Previous quiz answer — Kubernetes · PDF #184
Topic: Explain metrics-server.
Which component or service most directly matches this requirement?

C. metrics-server

Why: metrics-server fits this requirement because its role is collection of Kubernetes resource usage metrics for consumers such as resource-metric autoscaling. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: It is not a complete long-term monitoring and alerting system.

Today's Kubernetes scenario quiz · PDF #185

Interview topic: What is kubectl exec?

A pod repeatedly restarts after a rollout. Its current log is empty because the failing process exits quickly.

Which evidence should you collect first?

A. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.
B. Grant cluster-admin to the application as the first fix.
C. Increase every limit without checking the failure reason.
D. Delete all affected pods before preserving evidence.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
