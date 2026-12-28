---
date: 2033-02-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0909
---

Previous quiz answer — SRE & Engineering Judgement · PDF #908
Topic: Describe reducing deployment time.
Which workload controller is the best fit?

D. A DaemonSet targeting the eligible nodes.

Why: A DaemonSet reconciles a pod on each eligible node. Deployments manage replicated stateless workloads, StatefulSets support stable identity, and Jobs or CronJobs manage finite or scheduled work. A pod is the execution unit, not a general replacement for these controllers.

Practical takeaway: Check node selectors, tolerations and resource requests when a DaemonSet pod is missing from a node.

Today's SRE & Engineering Judgement scenario quiz · PDF #909

Interview topic: Explain optimizing CI/CD pipelines.

A team wants to shrink a model for constrained inference hardware without making unacceptable prediction errors.

Which validation must accompany a compression experiment?

A. Assume smaller files always produce lower end-to-end latency.
B. Check only that the compressed artifact loads.
C. Remove all difficult examples from the benchmark.
D. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
