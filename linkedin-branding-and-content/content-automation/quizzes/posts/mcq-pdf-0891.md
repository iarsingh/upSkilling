---
date: 2029-07-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0891
---

Previous quiz answer — SRE & Engineering Judgement · PDF #890
Topic: Describe a memory leak investigation.
Which investigation best distinguishes the resource bottleneck?

A. Correlate memory pressure and termination evidence with CPU, I/O and workload-level latency over the incident window.

Why: Memory, CPU scheduling, I/O and resource limits can create different symptoms. Averages can hide saturation and short spikes. Use process and host evidence to distinguish a leak, demand growth, contention or a configured limit.

Practical takeaway: Capture pressure and termination signals together with the application workload before tuning capacity.

Today's SRE & Engineering Judgement scenario quiz · PDF #891

Interview topic: Explain a CPU spike incident.

A service slows down even though average CPU utilization looks normal. Queueing increases and some processes are terminated under memory pressure.

Which investigation best distinguishes the resource bottleneck?

A. Increase every limit without checking whether demand is bounded.
B. Correlate memory pressure and termination evidence with CPU, I/O and workload-level latency over the incident window.
C. Treat additional swap as a universal fix for an application leak.
D. Assume normal average CPU excludes every resource bottleneck.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
