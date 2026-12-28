---
date: 2029-04-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0794
---

Previous quiz answer — System Design · PDF #793
Topic: What is sharding?
What should the team evaluate before adding more capacity?

D. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.

Why: Horizontal capacity helps only when work can be distributed. Hot keys and indivisible operations can limit scale. Splitting a tenant may improve writes while increasing read fan-out or coordination cost.

Practical takeaway: Benchmark the hottest key or tenant, not just average throughput across the cluster.

Today's System Design scenario quiz · PDF #794

Interview topic: Explain replication.

A customer-facing application needs durable transactional writes, a low-latency cache and long-term object storage. A proposal uses one component for all three without documenting guarantees.

Which design review question is most important?

A. Assume a cache is always a durable system of record.
B. Assume object storage provides the same transaction interface as a relational database.
C. Choose only by storage price per gigabyte.
D. Identify each access pattern and required consistency, durability and recovery semantics before selecting the storage role.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
