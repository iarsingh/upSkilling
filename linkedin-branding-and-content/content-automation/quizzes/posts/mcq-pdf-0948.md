---
date: 2033-05-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0948
---

Previous quiz answer — SRE & Engineering Judgement · PDF #947
Topic: Explain scaling ML inference systems.
What should the team measure before selecting an optimization?

D. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Why: End-to-end latency includes more than model execution. Batching, concurrency and hardware choices affect throughput, tail latency, memory and startup differently. Measure the workload before changing serving settings.

Practical takeaway: Load-test realistic payload sizes, concurrency and cold starts; verify output quality after optimization.

Today's SRE & Engineering Judgement scenario quiz · PDF #948

Interview topic: Describe GPU resource optimization.

A team wants to shrink a model for constrained inference hardware without making unacceptable prediction errors.

Which validation must accompany a compression experiment?

A. Check only that the compressed artifact loads.
B. Assume smaller files always produce lower end-to-end latency.
C. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.
D. Remove all difficult examples from the benchmark.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
