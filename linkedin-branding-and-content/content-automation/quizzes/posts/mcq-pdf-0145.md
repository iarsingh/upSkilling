---
date: 2027-07-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0145
---

Previous quiz answer — Kubernetes · PDF #144
Topic: Explain init containers.
Which component or service most directly matches this requirement?

B. Init container

Why: Init container fits this requirement because its role is setup work that must complete before the normal application containers start. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: Make initialization bounded and idempotent, and inspect init-container status.

Today's Kubernetes scenario quiz · PDF #145

Interview topic: What are sidecar containers?

A team needs a node-local telemetry agent to run once on every eligible Kubernetes node, including nodes added later.

Which workload controller is the best fit?

A. A DaemonSet targeting the eligible nodes.
B. A StatefulSet chosen only for stable storage identity.
C. A single fixed-replica Job for the entire cluster.
D. A CronJob that runs once a week.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
