---
date: 2027-03-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0022
---

Previous quiz answer — MLOps · PDF #21
Topic: What is canary deployment?
Which workload controller is the best fit?

D. A DaemonSet targeting the eligible nodes.

Why: A DaemonSet reconciles a pod on each eligible node. Deployments manage replicated stateless workloads, StatefulSets support stable identity, and Jobs or CronJobs manage finite or scheduled work. A pod is the execution unit, not a general replacement for these controllers.

Practical takeaway: Check node selectors, tolerations and resource requests when a DaemonSet pod is missing from a node.

Today's MLOps scenario quiz · PDF #22

Interview topic: Explain blue-green deployment.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Rebuild a different artifact during promotion without repeating validation.
B. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
C. Continue to full traffic because the build passed.
D. Compare only the number of deployment steps completed.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
