---
date: 2027-06-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0128
---

Previous quiz answer — Kubernetes · PDF #127
Topic: What is RBAC?
Which adjustment best reduces unnecessary access?

C. Use a dedicated identity and a narrowly scoped role and binding for the required resource operations.

Why: Namespaces organize resources but do not automatically provide every security boundary. Authorization is determined by identity and granted permissions. Separate sensitive credentials from ordinary configuration and restrict access to both as needed.

Practical takeaway: Exercise an allowed action and a forbidden action using the workload identity.

Today's Kubernetes scenario quiz · PDF #128

Interview topic: Explain ClusterRole.

During a platform review, the team needs a cluster-scoped role definition that can describe permissions reusable through appropriate bindings.

Which component or service most directly matches this requirement?

A. Cluster Autoscaler
B. ClusterRole
C. HorizontalPodAutoscaler
D. PersistentVolumeClaim

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
