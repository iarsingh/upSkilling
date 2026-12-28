---
date: 2029-02-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0730
---

Previous quiz answer — Linux, Networking & Security · PDF #729
Topic: What is inode exhaustion?
Which investigation best distinguishes the resource bottleneck?

B. Correlate memory pressure and termination evidence with CPU, I/O and workload-level latency over the incident window.

Why: Memory, CPU scheduling, I/O and resource limits can create different symptoms. Averages can hide saturation and short spikes. Use process and host evidence to distinguish a leak, demand growth, contention or a configured limit.

Practical takeaway: Capture pressure and termination signals together with the application workload before tuning capacity.

Today's Linux, Networking & Security scenario quiz · PDF #730

Interview topic: Explain Linux troubleshooting.

A Linux service becomes unavailable after restart. The process exits quickly, but an operator has not checked its unit status, logs or exit code.

Which first response gives the most useful evidence?

A. Assume a running service manager means the application is healthy.
B. Reboot repeatedly without preserving the failure evidence.
C. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.
D. Change several kernel settings before measuring the bottleneck.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
