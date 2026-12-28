---
date: 2032-02-11
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0754
---

Previous quiz answer — Linux, Networking & Security · PDF #753
Topic: What is kernel tuning?
Which first response gives the most useful evidence?

C. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.

Why: System state, process status and logs help distinguish startup configuration, permission, dependency and resource failures. Diagnose the observed failure before tuning. A generic system metric does not identify the application’s root cause by itself.

Practical takeaway: Record the exact timestamp, exit reason and recent change so a corrective action can be tested.

Today's Linux, Networking & Security scenario quiz · PDF #754

Interview topic: Explain sysctl.

A Linux service becomes unavailable after restart. The process exits quickly, but an operator has not checked its unit status, logs or exit code.

Which first response gives the most useful evidence?

A. Assume a running service manager means the application is healthy.
B. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.
C. Reboot repeatedly without preserving the failure evidence.
D. Change several kernel settings before measuring the bottleneck.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
