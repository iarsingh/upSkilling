---
date: 2032-01-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0739
---

Previous quiz answer — Linux, Networking & Security · PDF #738
Topic: Explain OOM killer.
Which investigation best distinguishes the resource bottleneck?

C. Correlate memory pressure and termination evidence with CPU, I/O and workload-level latency over the incident window.

Why: Memory, CPU scheduling, I/O and resource limits can create different symptoms. Averages can hide saturation and short spikes. Use process and host evidence to distinguish a leak, demand growth, contention or a configured limit.

Practical takeaway: Capture pressure and termination signals together with the application workload before tuning capacity.

Today's Linux, Networking & Security scenario quiz · PDF #739

Interview topic: What is process zombie?

A Linux service becomes unavailable after restart. The process exits quickly, but an operator has not checked its unit status, logs or exit code.

Which first response gives the most useful evidence?

A. Reboot repeatedly without preserving the failure evidence.
B. Change several kernel settings before measuring the bottleneck.
C. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.
D. Assume a running service manager means the application is healthy.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
