---
date: 2032-06-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0813
---

Previous quiz answer — System Design · PDF #812
Topic: Explain stream processing.
Which consumer design makes this failure safer?

C. Use a durable operation identifier and idempotent processing or atomic deduplication around the side effect.

Why: Many delivery configurations allow duplicates. Broker delivery guarantees do not automatically cover an external database or vendor API. Align acknowledgment, retry and deduplication with the actual side-effect boundary.

Practical takeaway: Test a crash after the side effect but before acknowledgment and verify there is no duplicate business action.

Today's System Design scenario quiz · PDF #813

Interview topic: What is serverless design?

A team is selecting a runtime for an HTTP workload. It has strict startup and networking requirements but limited capacity to operate cluster infrastructure.

What should drive the runtime decision?

A. Select the platform with the most configuration options regardless of team capacity.
B. Assume every serverless runtime has identical startup and network behavior.
C. Compare workload requirements, operational ownership, scaling behavior and isolation constraints before choosing a managed runtime or cluster.
D. Choose Kubernetes solely because the application is packaged in a container.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
