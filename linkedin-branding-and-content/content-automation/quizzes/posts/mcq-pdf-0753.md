---
date: 2029-03-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0753
---

Previous quiz answer — Linux, Networking & Security · PDF #752
Topic: Explain cgroups.
Which change most directly reduces the potential host impact?

B. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.

Why: Namespaces and cgroups provide isolation and resource accounting, but privileged access can undermine the boundary. Capabilities, syscall controls and mandatory access control can restrict behavior; they must be tested with application requirements.

Practical takeaway: Review host mounts, runtime sockets, capabilities and privilege settings as part of deployment policy.

Today's Linux, Networking & Security scenario quiz · PDF #753

Interview topic: What is kernel tuning?

A Linux service becomes unavailable after restart. The process exits quickly, but an operator has not checked its unit status, logs or exit code.

Which first response gives the most useful evidence?

A. Reboot repeatedly without preserving the failure evidence.
B. Assume a running service manager means the application is healthy.
C. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.
D. Change several kernel settings before measuring the bottleneck.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
