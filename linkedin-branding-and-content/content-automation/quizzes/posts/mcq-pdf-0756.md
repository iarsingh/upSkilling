---
date: 2032-02-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0756
---

Previous quiz answer — Linux, Networking & Security · PDF #755
Topic: What are common Linux failures?
Which first response gives the most useful evidence?

A. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.

Why: System state, process status and logs help distinguish startup configuration, permission, dependency and resource failures. Diagnose the observed failure before tuning. A generic system metric does not identify the application’s root cause by itself.

Practical takeaway: Record the exact timestamp, exit reason and recent change so a corrective action can be tested.

Today's Linux, Networking & Security scenario quiz · PDF #756

Interview topic: Explain production debugging.

A Linux service becomes unavailable after restart. The process exits quickly, but an operator has not checked its unit status, logs or exit code.

Which first response gives the most useful evidence?

A. Reboot repeatedly without preserving the failure evidence.
B. Change several kernel settings before measuring the bottleneck.
C. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.
D. Assume a running service manager means the application is healthy.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
