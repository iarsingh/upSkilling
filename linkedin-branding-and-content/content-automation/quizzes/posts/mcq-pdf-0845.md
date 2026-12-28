---
date: 2032-09-11
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0845
---

Previous quiz answer — System Design · PDF #844
Topic: Explain GPU cluster architecture.
Which explanation and adjustment are correct?

A. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.

Why: Taints repel pods unless tolerated. A toleration is permission, not a placement requirement. Node affinity or selectors constrain placement, and hardware resources must also be requested appropriately.

Practical takeaway: Check all scheduling constraints together, including resources, affinity, taints and topology.

Today's System Design scenario quiz · PDF #845

Interview topic: What is edge inference?

An inference API meets average latency targets, but its p99 latency rises sharply when requests contain large payloads and the model is cold.

What should the team measure before selecting an optimization?

A. Increase batch size without measuring request deadlines.
B. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.
C. Compare only average latency from a warm single-request test.
D. Choose an optimization solely from the model’s parameter count.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
