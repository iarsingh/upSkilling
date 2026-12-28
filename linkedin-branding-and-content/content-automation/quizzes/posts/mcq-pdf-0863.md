---
date: 2029-06-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0863
---

Previous quiz answer — SRE & Engineering Judgement · PDF #862
Topic: Describe a difficult Kubernetes incident.
Which evidence should you collect first?

B. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Why: Crash loops can come from configuration errors, application exits, failed probes or resource exhaustion. Previous logs and termination status distinguish these causes. Use debug access narrowly and preserve useful evidence.

Practical takeaway: Record the deployment revision and exact exit reason so the fix addresses the observed failure.

Today's SRE & Engineering Judgement scenario quiz · PDF #863

Interview topic: Tell me about a failed deployment.

A team needs a node-local telemetry agent to run once on every eligible Kubernetes node, including nodes added later.

Which workload controller is the best fit?

A. A single fixed-replica Job for the entire cluster.
B. A StatefulSet chosen only for stable storage identity.
C. A DaemonSet targeting the eligible nodes.
D. A CronJob that runs once a week.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
