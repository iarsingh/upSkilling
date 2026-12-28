---
date: 2033-06-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0964
---

Previous quiz answer — SRE & Engineering Judgement · PDF #963
Topic: Explain implementing HA architecture.
Which architecture review best exposes the remaining single point of failure?

A. Map the full dependency and recovery path across regions, then test failure-domain independence and failover.

Why: Availability depends on the complete dependency graph, not just workload replica count. Identity, state, networking, artifact access and operational control paths can share hidden failure domains.

Practical takeaway: Test application service and recovery operations during a simulated regional dependency failure.

Today's SRE & Engineering Judgement scenario quiz · PDF #964

Interview topic: Describe handling a noisy neighbor issue.

A service slows down even though average CPU utilization looks normal. Queueing increases and some processes are terminated under memory pressure.

Which investigation best distinguishes the resource bottleneck?

A. Treat additional swap as a universal fix for an application leak.
B. Correlate memory pressure and termination evidence with CPU, I/O and workload-level latency over the incident window.
C. Increase every limit without checking whether demand is bounded.
D. Assume normal average CPU excludes every resource bottleneck.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
