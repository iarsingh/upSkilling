---
date: 2032-03-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0764
---

Previous quiz answer — System Design · PDF #763
Topic: What is horizontal scaling?
What should the team evaluate before adding more capacity?

A. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.

Why: Horizontal capacity helps only when work can be distributed. Hot keys and indivisible operations can limit scale. Splitting a tenant may improve writes while increasing read fan-out or coordination cost.

Practical takeaway: Benchmark the hottest key or tenant, not just average throughput across the cluster.

Today's System Design scenario quiz · PDF #764

Interview topic: Explain vertical scaling.

A single tenant dominates one data partition while other partitions remain lightly loaded. Adding nodes does not remove the hot spot.

What should the team evaluate before adding more capacity?

A. Add a node without checking whether the hot key can move or split.
B. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.
C. Change the partition key without evaluating ordering, joins or reads.
D. Assume total cluster capacity is the only meaningful bottleneck.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
