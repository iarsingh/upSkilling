---
date: 2032-03-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0771
---

Previous quiz answer — System Design · PDF #770
Topic: Explain CAP theorem.
Which statement correctly identifies the tradeoff?

C. During the partition, a design cannot guarantee both linearizable behavior and successful responses to all non-failing-node requests.

Why: CAP’s consistency and availability terms have specific meanings during partitions. A system must decide which operations to reject, delay or allow with weaker consistency. This does not mean every everyday design choice is simply choosing two labels.

Practical takeaway: State the consistency guarantee required by each operation and define behavior during partition.

Today's System Design scenario quiz · PDF #771

Interview topic: What is eventual consistency?

A network partition separates replicas of a distributed datastore. Clients on both sides want to complete conflicting writes while also demanding one consistent ordering.

Which statement correctly identifies the tradeoff?

A. During the partition, a design cannot guarantee both linearizable behavior and successful responses to all non-failing-node requests.
B. Adding a cache guarantees global linearizability.
C. A third label on the architecture diagram removes the partition tradeoff.
D. Eventual convergence means every read always sees the latest completed write.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
