---
date: 2029-06-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0864
---

Previous quiz answer — SRE & Engineering Judgement · PDF #863
Topic: Tell me about a failed deployment.
Which workload controller is the best fit?

C. A DaemonSet targeting the eligible nodes.

Why: A DaemonSet reconciles a pod on each eligible node. Deployments manage replicated stateless workloads, StatefulSets support stable identity, and Jobs or CronJobs manage finite or scheduled work. A pod is the execution unit, not a general replacement for these controllers.

Practical takeaway: Check node selectors, tolerations and resource requests when a DaemonSet pod is missing from a node.

Today's SRE & Engineering Judgement scenario quiz · PDF #864

Interview topic: Explain how you reduced MTTR.

A customer-facing service is failing during a recent release. Several engineers start changing unrelated settings, and nobody owns communication or the recovery decision.

Which incident response is strongest?

A. Let all responders independently change production without coordination.
B. Treat finding one person to blame as the incident’s success criterion.
C. Assign incident roles, assess impact, coordinate a safe mitigation, and preserve a timeline for follow-up learning.
D. Delay mitigation until one engineer proves the complete root cause.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
