---
date: 2033-03-12
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0923
---

Previous quiz answer — SRE & Engineering Judgement · PDF #922
Topic: Describe improving deployment reliability.
Which workload controller is the best fit?

D. A DaemonSet targeting the eligible nodes.

Why: A DaemonSet reconciles a pod on each eligible node. Deployments manage replicated stateless workloads, StatefulSets support stable identity, and Jobs or CronJobs manage finite or scheduled work. A pod is the execution unit, not a general replacement for these controllers.

Practical takeaway: Check node selectors, tolerations and resource requests when a DaemonSet pod is missing from a node.

Today's SRE & Engineering Judgement scenario quiz · PDF #923

Interview topic: Explain handling conflicting priorities.

A cross-functional project is late. Teams disagree on scope, repeated manual handoffs cause errors, and the next release has no clear accountable owner.

Which response best demonstrates engineering ownership?

A. Automate the whole workflow without agreeing what correct completion means.
B. Report every task as complete while hiding unresolved dependencies.
C. Clarify the outcome and owners, expose constraints and evidence, agree a bounded recovery plan, and track whether it improves the workflow.
D. Blame another team before clarifying the failure conditions.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
