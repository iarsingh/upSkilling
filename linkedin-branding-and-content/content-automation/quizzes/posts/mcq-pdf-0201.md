---
date: 2028-07-30
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0201
---

Previous quiz answer — Kubernetes · PDF #200
Topic: Design a highly available Kubernetes cluster.
Which architecture review best exposes the remaining single point of failure?

B. Map the full dependency and recovery path across regions, then test failure-domain independence and failover.

Why: Availability depends on the complete dependency graph, not just workload replica count. Identity, state, networking, artifact access and operational control paths can share hidden failure domains.

Practical takeaway: Test application service and recovery operations during a simulated regional dependency failure.

Today's Containers scenario quiz · PDF #201

Interview topic: What is Docker?

A team packages an application and dependencies into a container, then assumes the container supplies its own independent kernel like a virtual machine.

Which correction is most accurate?

A. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.
B. Every container boots a separate guest kernel by definition.
C. Containerization removes the need for host patching.
D. Packaging an image alone guarantees a secure runtime configuration.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
