---
date: 2029-02-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0726
---

Previous quiz answer — Linux, Networking & Security · PDF #725
Topic: What is kernel panic?
Which first response gives the most useful evidence?

C. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.

Why: System state, process status and logs help distinguish startup configuration, permission, dependency and resource failures. Diagnose the observed failure before tuning. A generic system metric does not identify the application’s root cause by itself.

Practical takeaway: Record the exact timestamp, exit reason and recent change so a corrective action can be tested.

Today's Linux, Networking & Security scenario quiz · PDF #726

Interview topic: Explain memory leaks.

A service slows down even though average CPU utilization looks normal. Queueing increases and some processes are terminated under memory pressure.

Which investigation best distinguishes the resource bottleneck?

A. Increase every limit without checking whether demand is bounded.
B. Assume normal average CPU excludes every resource bottleneck.
C. Correlate memory pressure and termination evidence with CPU, I/O and workload-level latency over the incident window.
D. Treat additional swap as a universal fix for an application leak.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
