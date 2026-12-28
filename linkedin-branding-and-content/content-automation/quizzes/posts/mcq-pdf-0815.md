---
date: 2029-05-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0815
---

Previous quiz answer — System Design · PDF #814
Topic: Explain queue backpressure.
Which consumer design makes this failure safer?

C. Use a durable operation identifier and idempotent processing or atomic deduplication around the side effect.

Why: Many delivery configurations allow duplicates. Broker delivery guarantees do not automatically cover an external database or vendor API. Align acknowledgment, retry and deduplication with the actual side-effect boundary.

Practical takeaway: Test a crash after the side effect but before acknowledgment and verify there is no duplicate business action.

Today's System Design scenario quiz · PDF #815

Interview topic: What is autoscaling strategy?

HPA increases desired replicas during a spike, but new pods remain Pending because existing nodes cannot satisfy their resource requests.

Which response addresses both workload and infrastructure scaling?

A. Raise the HPA maximum alone and assume nodes are added automatically in every configuration.
B. Inspect pending-pod scheduling constraints and node-pool limits while verifying HPA metrics and resource requests.
C. Remove requests so the scheduler cannot account for workload demand.
D. Use a PDB as the mechanism for adding node capacity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
