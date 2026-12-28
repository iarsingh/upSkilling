---
date: 2027-03-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0020
---

Previous quiz answer — MLOps · PDF #19
Topic: Explain shadow deployment in ML.
Which workload controller is the best fit?

A. A DaemonSet targeting the eligible nodes.

Why: A DaemonSet reconciles a pod on each eligible node. Deployments manage replicated stateless workloads, StatefulSets support stable identity, and Jobs or CronJobs manage finite or scheduled work. A pod is the execution unit, not a general replacement for these controllers.

Practical takeaway: Check node selectors, tolerations and resource requests when a DaemonSet pod is missing from a node.

Today's MLOps scenario quiz · PDF #20

Interview topic: What is A/B testing for ML models?

A product team wants to estimate whether a candidate model improves a user outcome compared with the current model.

Which experiment design is most defensible?

A. Assign eligible units to controlled groups, define metrics and guardrails in advance, and analyse the resulting outcomes.
B. Let operators route only easy cases to the candidate.
C. Compare this week’s users with an unrelated historical cohort without checking confounders.
D. Declare a winner after the first positive observation.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
