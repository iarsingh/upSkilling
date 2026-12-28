---
date: 2033-01-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0899
---

Previous quiz answer — SRE & Engineering Judgement · PDF #898
Topic: Describe a deployment rollback scenario.
Which workload controller is the best fit?

B. A DaemonSet targeting the eligible nodes.

Why: A DaemonSet reconciles a pod on each eligible node. Deployments manage replicated stateless workloads, StatefulSets support stable identity, and Jobs or CronJobs manage finite or scheduled work. A pod is the execution unit, not a general replacement for these controllers.

Practical takeaway: Check node selectors, tolerations and resource requests when a DaemonSet pod is missing from a node.

Today's SRE & Engineering Judgement scenario quiz · PDF #899

Interview topic: Explain blue-green deployment implementation.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Compare only the number of deployment steps completed.
B. Rebuild a different artifact during promotion without repeating validation.
C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
D. Continue to full traffic because the build passed.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
