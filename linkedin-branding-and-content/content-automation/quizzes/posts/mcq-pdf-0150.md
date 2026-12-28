---
date: 2028-04-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0150
---

Previous quiz answer — Kubernetes · PDF #149
Topic: What is kubectl?
Which evidence should you collect first?

A. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Why: Crash loops can come from configuration errors, application exits, failed probes or resource exhaustion. Previous logs and termination status distinguish these causes. Use debug access narrowly and preserve useful evidence.

Practical takeaway: Record the deployment revision and exact exit reason so the fix addresses the observed failure.

Today's Kubernetes scenario quiz · PDF #150

Interview topic: Explain kubeconfig.

During a platform review, the team needs client configuration identifying Kubernetes clusters, users and contexts.

Which component or service most directly matches this requirement?

A. kubeadm
B. StatefulSet
C. Deployment
D. kubeconfig

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
