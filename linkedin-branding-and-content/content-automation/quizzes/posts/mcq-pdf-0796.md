---
date: 2029-04-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0796
---

Previous quiz answer — System Design · PDF #795
Topic: What is consensus algorithm?
What is the safe expectation for new committed writes?

C. A single remaining member cannot form a majority; restore quorum or follow a documented recovery process.

Why: Majority-based consensus avoids conflicting committed histories by requiring a quorum. Availability can be lost when a majority is unavailable. Protect snapshots and follow a tested recovery process rather than making independent writable replicas.

Practical takeaway: Test quorum-loss recovery in an isolated environment and verify snapshot consistency.

Today's System Design scenario quiz · PDF #796

Interview topic: Explain Raft.

A three-member consensus-backed control-plane datastore loses network connectivity to two members.

What is the safe expectation for new committed writes?

A. A single remaining member cannot form a majority; restore quorum or follow a documented recovery process.
B. Adding application replicas restores datastore quorum.
C. One member may safely accept conflicting writes independently on every partition.
D. Deleting datastore files on the surviving member is the first diagnostic step.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
