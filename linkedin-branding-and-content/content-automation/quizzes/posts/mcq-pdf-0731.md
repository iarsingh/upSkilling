---
date: 2029-02-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0731
---

Previous quiz answer — Linux, Networking & Security · PDF #730
Topic: Explain Linux troubleshooting.
Which first response gives the most useful evidence?

C. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.

Why: System state, process status and logs help distinguish startup configuration, permission, dependency and resource failures. Diagnose the observed failure before tuning. A generic system metric does not identify the application’s root cause by itself.

Practical takeaway: Record the exact timestamp, exit reason and recent change so a corrective action can be tested.

Today's Linux, Networking & Security scenario quiz · PDF #731

Interview topic: What is top command?

A Linux service becomes unavailable after restart. The process exits quickly, but an operator has not checked its unit status, logs or exit code.

Which first response gives the most useful evidence?

A. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.
B. Reboot repeatedly without preserving the failure evidence.
C. Assume a running service manager means the application is healthy.
D. Change several kernel settings before measuring the bottleneck.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
