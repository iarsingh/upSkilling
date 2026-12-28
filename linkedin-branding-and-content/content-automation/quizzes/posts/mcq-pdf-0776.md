---
date: 2032-04-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0776
---

Previous quiz answer — System Design · PDF #775
Topic: What is RabbitMQ?
Which consumer design makes this failure safer?

C. Use a durable operation identifier and idempotent processing or atomic deduplication around the side effect.

Why: Many delivery configurations allow duplicates. Broker delivery guarantees do not automatically cover an external database or vendor API. Align acknowledgment, retry and deduplication with the actual side-effect boundary.

Practical takeaway: Test a crash after the side effect but before acknowledgment and verify there is no duplicate business action.

Today's System Design scenario quiz · PDF #776

Interview topic: Explain event-driven architecture.

A consumer writes a result successfully, then crashes before acknowledging the message. The broker delivers the same message again.

Which consumer design makes this failure safer?

A. Assume every broker guarantees exactly-once external side effects by default.
B. Use a durable operation identifier and idempotent processing or atomic deduplication around the side effect.
C. Increase retry count without considering duplicate side effects.
D. Acknowledge before any durable work and accept silent data loss.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
