---
date: 2027-09-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0200
---

Previous quiz answer — Kubernetes · PDF #199
Topic: What are common Kubernetes failures?
Which evidence should you collect first?

D. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Why: Crash loops can come from configuration errors, application exits, failed probes or resource exhaustion. Previous logs and termination status distinguish these causes. Use debug access narrowly and preserve useful evidence.

Practical takeaway: Record the deployment revision and exact exit reason so the fix addresses the observed failure.

Today's Kubernetes scenario quiz · PDF #200

Interview topic: Design a highly available Kubernetes cluster.

A platform has clusters in two regions, but both depend on one regional identity or deployment component. A failure in that region prevents recovery operations.

Which architecture review best exposes the remaining single point of failure?

A. Count clusters and assume every dependency is independent.
B. Map the full dependency and recovery path across regions, then test failure-domain independence and failover.
C. Place copies in different regions but share every regional dependency without review.
D. Use only successful application pings as evidence of control-plane recovery.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
