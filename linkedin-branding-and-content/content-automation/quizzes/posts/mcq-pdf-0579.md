---
date: 2030-12-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0579
---

Previous quiz answer — GCP & Cloud · PDF #578
Topic: Explain Config Connector.
Which design enforces that requirement at the Kubernetes API boundary?

C. Use a validating admission policy or controller with clear rules, failure behavior and tested exceptions.

Why: Templating and reconciliation help produce or manage resources, but admission validation decides whether a submitted object is accepted. Account for controller availability, policy rollout and break-glass procedures.

Practical takeaway: Test allowed and denied objects and the policy service’s failure behavior before enforcement.

Today's GCP & Cloud scenario quiz · PDF #579

Interview topic: What is Deployment Manager?

A team needs a node-local telemetry agent to run once on every eligible Kubernetes node, including nodes added later.

Which workload controller is the best fit?

A. A DaemonSet targeting the eligible nodes.
B. A single fixed-replica Job for the entire cluster.
C. A CronJob that runs once a week.
D. A StatefulSet chosen only for stable storage identity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
