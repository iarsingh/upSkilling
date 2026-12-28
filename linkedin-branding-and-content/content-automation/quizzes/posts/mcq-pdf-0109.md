---
date: 2027-06-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0109
---

Previous quiz answer — Kubernetes · PDF #108
Topic: Explain DaemonSets.
Which component or service most directly matches this requirement?

D. DaemonSet

Why: DaemonSet fits this requirement because its role is a node-local agent on every eligible node, including nodes added later. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: Check node selection, tolerations and permissions for the agent.

Today's Kubernetes scenario quiz · PDF #109

Interview topic: What is a Job in Kubernetes?

During a platform review, the team needs a finite task whose successful completion is tracked by Kubernetes.

Which component or service most directly matches this requirement?

A. Job
B. CronJob
C. kube-controller-manager
D. etcd

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
