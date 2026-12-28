---
date: 2027-05-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0104
---

Previous quiz answer — Kubernetes · PDF #103
Topic: What is a pod?
Which component or service most directly matches this requirement?

B. Pod

Why: Pod fits this requirement because its role is one or more tightly coupled containers sharing a network namespace and declared storage volumes. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: Check the shared network and volume requirements before deciding which containers belong together.

Today's Kubernetes scenario quiz · PDF #104

Interview topic: Difference between pod and container?

A team needs a node-local telemetry agent to run once on every eligible Kubernetes node, including nodes added later.

Which workload controller is the best fit?

A. A CronJob that runs once a week.
B. A DaemonSet targeting the eligible nodes.
C. A single fixed-replica Job for the entire cluster.
D. A StatefulSet chosen only for stable storage identity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
