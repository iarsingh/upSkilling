---
date: 2029-06-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0844
---

Previous quiz answer — System Design · PDF #843
Topic: What is inference gateway?
What should the team measure before selecting an optimization?

D. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Why: End-to-end latency includes more than model execution. Batching, concurrency and hardware choices affect throughput, tail latency, memory and startup differently. Measure the workload before changing serving settings.

Practical takeaway: Load-test realistic payload sizes, concurrency and cold starts; verify output quality after optimization.

Today's System Design scenario quiz · PDF #844

Interview topic: Explain GPU cluster architecture.

A workload has a toleration for a GPU-node taint, but some replicas still run on general-purpose nodes.

Which explanation and adjustment are correct?

A. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.
B. Removing all resource requests guarantees GPU placement.
C. A PodDisruptionBudget selects the node hardware.
D. A toleration always forces pods onto the tainted nodes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
