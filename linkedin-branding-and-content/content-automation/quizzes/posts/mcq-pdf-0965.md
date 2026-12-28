---
date: 2033-06-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0965
---

Previous quiz answer — SRE & Engineering Judgement · PDF #964
Topic: Describe handling a noisy neighbor issue.
Which investigation best distinguishes the resource bottleneck?

B. Correlate memory pressure and termination evidence with CPU, I/O and workload-level latency over the incident window.

Why: Memory, CPU scheduling, I/O and resource limits can create different symptoms. Averages can hide saturation and short spikes. Use process and host evidence to distinguish a leak, demand growth, contention or a configured limit.

Practical takeaway: Capture pressure and termination signals together with the application workload before tuning capacity.

Today's SRE & Engineering Judgement scenario quiz · PDF #965

Interview topic: Explain storage outage troubleshooting.

A stateful application restarts successfully but loses files written only to its container’s writable layer.

Which design best meets a requirement to retain that data across replacement?

A. Increase the replica count without coordinating shared writes.
B. Use storage with the required persistence and access semantics, and test restore and attachment behavior.
C. Assume every container filesystem survives pod replacement.
D. Store the only copy in a tmpfs volume.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
