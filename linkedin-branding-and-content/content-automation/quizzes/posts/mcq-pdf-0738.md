---
date: 2029-02-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0738
---

Previous quiz answer — Linux, Networking & Security · PDF #737
Topic: What is swap memory?
Which investigation best distinguishes the resource bottleneck?

A. Correlate memory pressure and termination evidence with CPU, I/O and workload-level latency over the incident window.

Why: Memory, CPU scheduling, I/O and resource limits can create different symptoms. Averages can hide saturation and short spikes. Use process and host evidence to distinguish a leak, demand growth, contention or a configured limit.

Practical takeaway: Capture pressure and termination signals together with the application workload before tuning capacity.

Today's Linux, Networking & Security scenario quiz · PDF #738

Interview topic: Explain OOM killer.

A service slows down even though average CPU utilization looks normal. Queueing increases and some processes are terminated under memory pressure.

Which investigation best distinguishes the resource bottleneck?

A. Increase every limit without checking whether demand is bounded.
B. Treat additional swap as a universal fix for an application leak.
C. Correlate memory pressure and termination evidence with CPU, I/O and workload-level latency over the incident window.
D. Assume normal average CPU excludes every resource bottleneck.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
