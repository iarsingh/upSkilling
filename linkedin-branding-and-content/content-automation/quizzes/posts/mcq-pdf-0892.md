---
date: 2032-12-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0892
---

Previous quiz answer — SRE & Engineering Judgement · PDF #891
Topic: Explain a CPU spike incident.
Which investigation best distinguishes the resource bottleneck?

B. Correlate memory pressure and termination evidence with CPU, I/O and workload-level latency over the incident window.

Why: Memory, CPU scheduling, I/O and resource limits can create different symptoms. Averages can hide saturation and short spikes. Use process and host evidence to distinguish a leak, demand growth, contention or a configured limit.

Practical takeaway: Capture pressure and termination signals together with the application workload before tuning capacity.

Today's SRE & Engineering Judgement scenario quiz · PDF #892

Interview topic: Describe node pressure handling.

A three-replica service must keep at least two ready replicas during a planned node drain.

Which combination best supports that goal?

A. Assume container memory limits reserve physical memory on every node.
B. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.
C. Place all replicas on one node and set minAvailable to three before draining it.
D. Use a PDB as a guarantee against every node or zone failure.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
