---
date: 2029-06-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0852
---

Previous quiz answer — System Design · PDF #851
Topic: What is DR testing?
What should be established before the experiment?

A. A testable hypothesis, bounded blast radius, observability, authorization and explicit abort and recovery procedures.

Why: Resilience experiments should produce evidence about a defined failure response. Start with controlled environments and limited scope as appropriate, and stop when guardrails are crossed. A failure injection without a hypothesis is not a useful experiment.

Practical takeaway: Practise abort and recovery paths before exposing customer traffic to a new experiment.

Today's System Design scenario quiz · PDF #852

Interview topic: Explain scaling bottlenecks.

A single tenant dominates one data partition while other partitions remain lightly loaded. Adding nodes does not remove the hot spot.

What should the team evaluate before adding more capacity?

A. Add a node without checking whether the hot key can move or split.
B. Change the partition key without evaluating ordering, joins or reads.
C. Assume total cluster capacity is the only meaningful bottleneck.
D. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
