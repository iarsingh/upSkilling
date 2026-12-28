---
date: 2032-03-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0773
---

Previous quiz answer — System Design · PDF #772
Topic: Explain strong consistency.
Which statement correctly identifies the tradeoff?

D. During the partition, a design cannot guarantee both linearizable behavior and successful responses to all non-failing-node requests.

Why: CAP’s consistency and availability terms have specific meanings during partitions. A system must decide which operations to reject, delay or allow with weaker consistency. This does not mean every everyday design choice is simply choosing two labels.

Practical takeaway: State the consistency guarantee required by each operation and define behavior during partition.

Today's System Design scenario quiz · PDF #773

Interview topic: What is message queue?

A consumer writes a result successfully, then crashes before acknowledging the message. The broker delivers the same message again.

Which consumer design makes this failure safer?

A. Use a durable operation identifier and idempotent processing or atomic deduplication around the side effect.
B. Assume every broker guarantees exactly-once external side effects by default.
C. Increase retry count without considering duplicate side effects.
D. Acknowledge before any durable work and accept silent data loss.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
