---
date: 2027-08-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0188
---

Previous quiz answer — Kubernetes · PDF #187
Topic: What is topology spread constraint?
Which explanation and adjustment are correct?

B. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.

Why: Taints repel pods unless tolerated. A toleration is permission, not a placement requirement. Node affinity or selectors constrain placement, and hardware resources must also be requested appropriately.

Practical takeaway: Check all scheduling constraints together, including resources, affinity, taints and topology.

Today's Kubernetes scenario quiz · PDF #188

Interview topic: Explain multi-cluster Kubernetes.

A platform has clusters in two regions, but both depend on one regional identity or deployment component. A failure in that region prevents recovery operations.

Which architecture review best exposes the remaining single point of failure?

A. Use only successful application pings as evidence of control-plane recovery.
B. Count clusters and assume every dependency is independent.
C. Map the full dependency and recovery path across regions, then test failure-domain independence and failover.
D. Place copies in different regions but share every regional dependency without review.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
