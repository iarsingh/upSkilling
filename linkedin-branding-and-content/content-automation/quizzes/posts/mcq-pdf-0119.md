---
date: 2027-06-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0119
---

Previous quiz answer — Kubernetes · PDF #118
Topic: Explain CSI.
Which design best meets a requirement to retain that data across replacement?

D. Use storage with the required persistence and access semantics, and test restore and attachment behavior.

Why: Container writable layers are not a durable data strategy. Persistent volumes, managed storage and backups have different guarantees. Check access modes, failure domains, consistency and recovery objectives, not just the existence of a mount.

Practical takeaway: Replace the workload deliberately and verify both data survival and recovery from backup.

Today's Kubernetes scenario quiz · PDF #119

Interview topic: What is CoreDNS?

During a platform review, the team needs DNS-based name resolution for services in a Kubernetes cluster.

Which component or service most directly matches this requirement?

A. CoreDNS
B. ConfigMap
C. HorizontalPodAutoscaler
D. RoleBinding

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
