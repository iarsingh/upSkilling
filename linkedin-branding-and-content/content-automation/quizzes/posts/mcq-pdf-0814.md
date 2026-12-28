---
date: 2032-06-30
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0814
---

Previous quiz answer — System Design · PDF #813
Topic: What is serverless design?
What should drive the runtime decision?

C. Compare workload requirements, operational ownership, scaling behavior and isolation constraints before choosing a managed runtime or cluster.

Why: A container format does not determine the required hosting platform. Managed services trade infrastructure responsibility against platform constraints. Establish workload fit, resource limits, connectivity and operational requirements before adopting a runtime.

Practical takeaway: Test a representative workload on the candidate runtime, including startup, networking and failure behavior.

Today's System Design scenario quiz · PDF #814

Interview topic: Explain queue backpressure.

A consumer writes a result successfully, then crashes before acknowledging the message. The broker delivers the same message again.

Which consumer design makes this failure safer?

A. Assume every broker guarantees exactly-once external side effects by default.
B. Increase retry count without considering duplicate side effects.
C. Use a durable operation identifier and idempotent processing or atomic deduplication around the side effect.
D. Acknowledge before any durable work and accept silent data loss.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
