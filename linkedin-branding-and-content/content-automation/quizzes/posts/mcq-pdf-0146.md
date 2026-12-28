---
date: 2027-07-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0146
---

Previous quiz answer — Kubernetes · PDF #145
Topic: What are sidecar containers?
Which workload controller is the best fit?

A. A DaemonSet targeting the eligible nodes.

Why: A DaemonSet reconciles a pod on each eligible node. Deployments manage replicated stateless workloads, StatefulSets support stable identity, and Jobs or CronJobs manage finite or scheduled work. A pod is the execution unit, not a general replacement for these controllers.

Practical takeaway: Check node selectors, tolerations and resource requests when a DaemonSet pod is missing from a node.

Today's Kubernetes scenario quiz · PDF #146

Interview topic: Explain pod lifecycle.

A team needs a node-local telemetry agent to run once on every eligible Kubernetes node, including nodes added later.

Which workload controller is the best fit?

A. A CronJob that runs once a week.
B. A StatefulSet chosen only for stable storage identity.
C. A DaemonSet targeting the eligible nodes.
D. A single fixed-replica Job for the entire cluster.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
