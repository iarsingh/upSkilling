---
date: 2032-03-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0772
---

Previous quiz answer — System Design · PDF #771
Topic: What is eventual consistency?
Which statement correctly identifies the tradeoff?

A. During the partition, a design cannot guarantee both linearizable behavior and successful responses to all non-failing-node requests.

Why: CAP’s consistency and availability terms have specific meanings during partitions. A system must decide which operations to reject, delay or allow with weaker consistency. This does not mean every everyday design choice is simply choosing two labels.

Practical takeaway: State the consistency guarantee required by each operation and define behavior during partition.

Today's System Design scenario quiz · PDF #772

Interview topic: Explain strong consistency.

A network partition separates replicas of a distributed datastore. Clients on both sides want to complete conflicting writes while also demanding one consistent ordering.

Which statement correctly identifies the tradeoff?

A. A third label on the architecture diagram removes the partition tradeoff.
B. Eventual convergence means every read always sees the latest completed write.
C. Adding a cache guarantees global linearizability.
D. During the partition, a design cannot guarantee both linearizable behavior and successful responses to all non-failing-node requests.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
