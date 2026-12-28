---
date: 2027-08-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0189
---

Previous quiz answer — Kubernetes · PDF #188
Topic: Explain multi-cluster Kubernetes.
Which architecture review best exposes the remaining single point of failure?

C. Map the full dependency and recovery path across regions, then test failure-domain independence and failover.

Why: Availability depends on the complete dependency graph, not just workload replica count. Identity, state, networking, artifact access and operational control paths can share hidden failure domains.

Practical takeaway: Test application service and recovery operations during a simulated regional dependency failure.

Today's Kubernetes scenario quiz · PDF #189

Interview topic: What is kube-bench?

A pod repeatedly restarts after a rollout. Its current log is empty because the failing process exits quickly.

Which evidence should you collect first?

A. Delete all affected pods before preserving evidence.
B. Grant cluster-admin to the application as the first fix.
C. Increase every limit without checking the failure reason.
D. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
