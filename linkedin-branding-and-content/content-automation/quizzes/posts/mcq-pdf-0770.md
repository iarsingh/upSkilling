---
date: 2032-03-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0770
---

Previous quiz answer — System Design · PDF #769
Topic: What is distributed system?
Which design practice most directly reduces this contract risk?

C. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's System Design scenario quiz · PDF #770

Interview topic: Explain CAP theorem.

A network partition separates replicas of a distributed datastore. Clients on both sides want to complete conflicting writes while also demanding one consistent ordering.

Which statement correctly identifies the tradeoff?

A. A third label on the architecture diagram removes the partition tradeoff.
B. Adding a cache guarantees global linearizability.
C. During the partition, a design cannot guarantee both linearizable behavior and successful responses to all non-failing-node requests.
D. Eventual convergence means every read always sees the latest completed write.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
