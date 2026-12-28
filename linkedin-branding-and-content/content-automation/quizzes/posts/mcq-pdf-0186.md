---
date: 2028-06-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0186
---

Previous quiz answer — Kubernetes · PDF #185
Topic: What is kubectl exec?
Which evidence should you collect first?

A. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Why: Crash loops can come from configuration errors, application exits, failed probes or resource exhaustion. Previous logs and termination status distinguish these causes. Use debug access narrowly and preserve useful evidence.

Practical takeaway: Record the deployment revision and exact exit reason so the fix addresses the observed failure.

Today's Kubernetes scenario quiz · PDF #186

Interview topic: Explain ephemeral containers.

A pod repeatedly restarts after a rollout. Its current log is empty because the failing process exits quickly.

Which evidence should you collect first?

A. Increase every limit without checking the failure reason.
B. Grant cluster-admin to the application as the first fix.
C. Delete all affected pods before preserving evidence.
D. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
