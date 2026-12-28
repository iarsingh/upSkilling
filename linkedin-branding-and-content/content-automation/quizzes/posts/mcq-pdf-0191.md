---
date: 2027-08-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0191
---

Previous quiz answer — Kubernetes · PDF #190
Topic: Explain kube-hunter.
Which evidence should you collect first?

B. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Why: Crash loops can come from configuration errors, application exits, failed probes or resource exhaustion. Previous logs and termination status distinguish these causes. Use debug access narrowly and preserve useful evidence.

Practical takeaway: Record the deployment revision and exact exit reason so the fix addresses the observed failure.

Today's Kubernetes scenario quiz · PDF #191

Interview topic: What is Falco?

A pod repeatedly restarts after a rollout. Its current log is empty because the failing process exits quickly.

Which evidence should you collect first?

A. Delete all affected pods before preserving evidence.
B. Increase every limit without checking the failure reason.
C. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.
D. Grant cluster-admin to the application as the first fix.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
