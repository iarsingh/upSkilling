---
date: 2028-05-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0169
---

Previous quiz answer — Kubernetes · PDF #168
Topic: Explain cluster federation.
Which architecture review best exposes the remaining single point of failure?

A. Map the full dependency and recovery path across regions, then test failure-domain independence and failover.

Why: Availability depends on the complete dependency graph, not just workload replica count. Identity, state, networking, artifact access and operational control paths can share hidden failure domains.

Practical takeaway: Test application service and recovery operations during a simulated regional dependency failure.

Today's Kubernetes scenario quiz · PDF #169

Interview topic: What is kubeadm?

During a platform review, the team needs bootstrapping tasks for a Kubernetes cluster.

Which component or service most directly matches this requirement?

A. ReplicaSet
B. Pod
C. kubeadm
D. DaemonSet

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
