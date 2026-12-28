---
date: 2029-08-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0921
---

Previous quiz answer — SRE & Engineering Judgement · PDF #920
Topic: Describe a monitoring dashboard you built.
Which addition most directly closes this visibility gap?

D. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's SRE & Engineering Judgement scenario quiz · PDF #921

Interview topic: Explain a production debugging strategy.

A Linux service becomes unavailable after restart. The process exits quickly, but an operator has not checked its unit status, logs or exit code.

Which first response gives the most useful evidence?

A. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.
B. Assume a running service manager means the application is healthy.
C. Change several kernel settings before measuring the bottleneck.
D. Reboot repeatedly without preserving the failure evidence.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
