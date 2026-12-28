---
date: 2029-07-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0870
---

Previous quiz answer — SRE & Engineering Judgement · PDF #869
Topic: Explain a scaling problem you fixed.
What should the team evaluate before adding more capacity?

B. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.

Why: Horizontal capacity helps only when work can be distributed. Hot keys and indivisible operations can limit scale. Splitting a tenant may improve writes while increasing read fan-out or coordination cost.

Practical takeaway: Benchmark the hottest key or tenant, not just average throughput across the cluster.

Today's SRE & Engineering Judgement scenario quiz · PDF #870

Interview topic: Describe a cloud cost optimization initiative.

A team wants to shrink a model for constrained inference hardware without making unacceptable prediction errors.

Which validation must accompany a compression experiment?

A. Assume smaller files always produce lower end-to-end latency.
B. Remove all difficult examples from the benchmark.
C. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.
D. Check only that the compressed artifact loads.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
