---
date: 2029-07-31
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0898
---

Previous quiz answer — SRE & Engineering Judgement · PDF #897
Topic: Explain a service mesh issue.
What should you check before replacing the networking plugin?

A. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's SRE & Engineering Judgement scenario quiz · PDF #898

Interview topic: Describe a deployment rollback scenario.

A team needs a node-local telemetry agent to run once on every eligible Kubernetes node, including nodes added later.

Which workload controller is the best fit?

A. A StatefulSet chosen only for stable storage identity.
B. A DaemonSet targeting the eligible nodes.
C. A CronJob that runs once a week.
D. A single fixed-replica Job for the entire cluster.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
