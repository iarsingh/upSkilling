---
date: 2032-09-12
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0846
---

Previous quiz answer — System Design · PDF #845
Topic: What is edge inference?
What should the team measure before selecting an optimization?

B. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Why: End-to-end latency includes more than model execution. Batching, concurrency and hardware choices affect throughput, tail latency, memory and startup differently. Measure the workload before changing serving settings.

Practical takeaway: Load-test realistic payload sizes, concurrency and cold starts; verify output quality after optimization.

Today's System Design scenario quiz · PDF #846

Interview topic: Explain hybrid cloud architecture.

A private workload has no public IP but needs approved outbound access and controlled connectivity to internal services.

Which network design is most defensible?

A. Allow unrestricted inbound traffic to repair any outbound problem.
B. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.
C. Assume private IP addresses alone enforce every access restriction.
D. Treat NAT as a complete application authorization mechanism.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
