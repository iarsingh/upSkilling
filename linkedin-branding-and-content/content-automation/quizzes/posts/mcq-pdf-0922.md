---
date: 2033-03-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0922
---

Previous quiz answer — SRE & Engineering Judgement · PDF #921
Topic: Explain a production debugging strategy.
Which first response gives the most useful evidence?

A. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.

Why: System state, process status and logs help distinguish startup configuration, permission, dependency and resource failures. Diagnose the observed failure before tuning. A generic system metric does not identify the application’s root cause by itself.

Practical takeaway: Record the exact timestamp, exit reason and recent change so a corrective action can be tested.

Today's SRE & Engineering Judgement scenario quiz · PDF #922

Interview topic: Describe improving deployment reliability.

A team needs a node-local telemetry agent to run once on every eligible Kubernetes node, including nodes added later.

Which workload controller is the best fit?

A. A single fixed-replica Job for the entire cluster.
B. A CronJob that runs once a week.
C. A StatefulSet chosen only for stable storage identity.
D. A DaemonSet targeting the eligible nodes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
