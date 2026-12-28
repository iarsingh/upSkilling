---
date: 2029-10-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0986
---

Previous quiz answer — SRE & Engineering Judgement · PDF #985
Topic: Explain reducing deployment risk.
Which workload controller is the best fit?

D. A DaemonSet targeting the eligible nodes.

Why: A DaemonSet reconciles a pod on each eligible node. Deployments manage replicated stateless workloads, StatefulSets support stable identity, and Jobs or CronJobs manage finite or scheduled work. A pod is the execution unit, not a general replacement for these controllers.

Practical takeaway: Check node selectors, tolerations and resource requests when a DaemonSet pod is missing from a node.

Today's SRE & Engineering Judgement scenario quiz · PDF #986

Interview topic: Describe implementing observability at scale.

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Add more copies of the same CPU graph.
B. Assume that healthy hosts imply correct application responses.
C. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.
D. Measure only whether the dashboard URL loads.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
