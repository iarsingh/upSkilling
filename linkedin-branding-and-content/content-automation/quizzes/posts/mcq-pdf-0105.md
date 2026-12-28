---
date: 2027-12-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0105
---

Previous quiz answer — Kubernetes · PDF #104
Topic: Difference between pod and container?
Which workload controller is the best fit?

B. A DaemonSet targeting the eligible nodes.

Why: A DaemonSet reconciles a pod on each eligible node. Deployments manage replicated stateless workloads, StatefulSets support stable identity, and Jobs or CronJobs manage finite or scheduled work. A pod is the execution unit, not a general replacement for these controllers.

Practical takeaway: Check node selectors, tolerations and resource requests when a DaemonSet pod is missing from a node.

Today's Kubernetes scenario quiz · PDF #105

Interview topic: What is a deployment?

During a platform review, the team needs declarative rollout and replica management for interchangeable stateless application pods.

Which component or service most directly matches this requirement?

A. CronJob
B. DaemonSet
C. Deployment
D. ReplicaSet

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
