---
date: 2029-04-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0798
---

Previous quiz answer — System Design · PDF #797
Topic: What is leader election?
What is the safe expectation for new committed writes?

A. A single remaining member cannot form a majority; restore quorum or follow a documented recovery process.

Why: Majority-based consensus avoids conflicting committed histories by requiring a quorum. Availability can be lost when a majority is unavailable. Protect snapshots and follow a tested recovery process rather than making independent writable replicas.

Practical takeaway: Test quorum-loss recovery in an isolated environment and verify snapshot consistency.

Today's System Design scenario quiz · PDF #798

Interview topic: Explain distributed locking.

A client retries a payment request after losing the response. The original operation may already have committed.

Which server-side behavior prevents a duplicate business action?

A. Store deduplication state only in the memory of one replica.
B. Assume a timeout proves no state changed.
C. Use a different random operation key for every retry of the same action.
D. Atomically associate a scoped operation key with the action and durable result, and reuse that result for a valid retry.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
