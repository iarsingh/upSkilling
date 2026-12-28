---
date: 2032-05-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0799
---

Previous quiz answer — System Design · PDF #798
Topic: Explain distributed locking.
Which server-side behavior prevents a duplicate business action?

D. Atomically associate a scoped operation key with the action and durable result, and reuse that result for a valid retry.

Why: Idempotency needs a well-defined operation boundary and durable coordination. A lock alone does not establish whether a previous action committed. Define behavior for concurrent duplicates, changed payloads and expired records.

Practical takeaway: Test two concurrent requests with the same key and a crash immediately after the side effect.

Today's System Design scenario quiz · PDF #799

Interview topic: What is idempotency?

A client retries a payment request after losing the response. The original operation may already have committed.

Which server-side behavior prevents a duplicate business action?

A. Assume a timeout proves no state changed.
B. Atomically associate a scoped operation key with the action and durable result, and reuse that result for a valid retry.
C. Store deduplication state only in the memory of one replica.
D. Use a different random operation key for every retry of the same action.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
