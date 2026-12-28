---
date: 2029-08-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0908
---

Previous quiz answer — SRE & Engineering Judgement · PDF #907
Topic: Explain image vulnerability remediation.
Which foundation should be established before broad rollout?

C. Define scoped identity, trusted release artifacts, observable service objectives and a tested recovery path for the target workload.

Why: Platform readiness requires a coherent operating model across access, delivery, observability and recovery. Tool selection should implement explicit requirements. Validate the real workload path and document the boundaries and owners.

Practical takeaway: Run one representative release and one bounded failure-recovery exercise before extending the platform.

Today's SRE & Engineering Judgement scenario quiz · PDF #908

Interview topic: Describe reducing deployment time.

A team needs a node-local telemetry agent to run once on every eligible Kubernetes node, including nodes added later.

Which workload controller is the best fit?

A. A CronJob that runs once a week.
B. A StatefulSet chosen only for stable storage identity.
C. A single fixed-replica Job for the entire cluster.
D. A DaemonSet targeting the eligible nodes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
