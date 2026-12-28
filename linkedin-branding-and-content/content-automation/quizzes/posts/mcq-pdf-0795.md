---
date: 2029-04-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0795
---

Previous quiz answer — System Design · PDF #794
Topic: Explain replication.
Which design review question is most important?

D. Identify each access pattern and required consistency, durability and recovery semantics before selecting the storage role.

Why: Transactional databases, caches and object stores have different interfaces and guarantees. Replication, backups and failover also solve different problems. Define the authoritative data source and recovery plan for each role.

Practical takeaway: Test cache loss and storage failover without losing the system-of-record data.

Today's System Design scenario quiz · PDF #795

Interview topic: What is consensus algorithm?

A three-member consensus-backed control-plane datastore loses network connectivity to two members.

What is the safe expectation for new committed writes?

A. One member may safely accept conflicting writes independently on every partition.
B. Adding application replicas restores datastore quorum.
C. A single remaining member cannot form a majority; restore quorum or follow a documented recovery process.
D. Deleting datastore files on the surviving member is the first diagnostic step.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
