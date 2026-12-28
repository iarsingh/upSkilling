---
date: 2029-07-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0890
---

Previous quiz answer — SRE & Engineering Judgement · PDF #889
Topic: Explain pod crash debugging.
Which evidence should you collect first?

D. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Why: Crash loops can come from configuration errors, application exits, failed probes or resource exhaustion. Previous logs and termination status distinguish these causes. Use debug access narrowly and preserve useful evidence.

Practical takeaway: Record the deployment revision and exact exit reason so the fix addresses the observed failure.

Today's SRE & Engineering Judgement scenario quiz · PDF #890

Interview topic: Describe a memory leak investigation.

A service slows down even though average CPU utilization looks normal. Queueing increases and some processes are terminated under memory pressure.

Which investigation best distinguishes the resource bottleneck?

A. Correlate memory pressure and termination evidence with CPU, I/O and workload-level latency over the incident window.
B. Assume normal average CPU excludes every resource bottleneck.
C. Treat additional swap as a universal fix for an application leak.
D. Increase every limit without checking whether demand is bounded.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
