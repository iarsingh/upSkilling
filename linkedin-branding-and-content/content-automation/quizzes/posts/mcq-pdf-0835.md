---
date: 2032-08-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0835
---

Previous quiz answer — System Design · PDF #834
Topic: Explain architecture governance.
Which design practice most directly reduces this contract risk?

B. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's System Design scenario quiz · PDF #835

Interview topic: What is platform scalability challenge?

A single tenant dominates one data partition while other partitions remain lightly loaded. Adding nodes does not remove the hot spot.

What should the team evaluate before adding more capacity?

A. Assume total cluster capacity is the only meaningful bottleneck.
B. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.
C. Add a node without checking whether the hot key can move or split.
D. Change the partition key without evaluating ordering, joins or reads.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
