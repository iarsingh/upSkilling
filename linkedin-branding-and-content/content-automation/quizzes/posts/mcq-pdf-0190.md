---
date: 2028-07-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0190
---

Previous quiz answer — Kubernetes · PDF #189
Topic: What is kube-bench?
Which evidence should you collect first?

D. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Why: Crash loops can come from configuration errors, application exits, failed probes or resource exhaustion. Previous logs and termination status distinguish these causes. Use debug access narrowly and preserve useful evidence.

Practical takeaway: Record the deployment revision and exact exit reason so the fix addresses the observed failure.

Today's Kubernetes scenario quiz · PDF #190

Interview topic: Explain kube-hunter.

A pod repeatedly restarts after a rollout. Its current log is empty because the failing process exits quickly.

Which evidence should you collect first?

A. Grant cluster-admin to the application as the first fix.
B. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.
C. Delete all affected pods before preserving evidence.
D. Increase every limit without checking the failure reason.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
