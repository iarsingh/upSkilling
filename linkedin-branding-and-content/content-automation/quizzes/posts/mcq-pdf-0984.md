---
date: 2029-10-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0984
---

Previous quiz answer — SRE & Engineering Judgement · PDF #983
Topic: Explain a complex debugging session.
Which first response gives the most useful evidence?

B. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.

Why: System state, process status and logs help distinguish startup configuration, permission, dependency and resource failures. Diagnose the observed failure before tuning. A generic system metric does not identify the application’s root cause by itself.

Practical takeaway: Record the exact timestamp, exit reason and recent change so a corrective action can be tested.

Today's SRE & Engineering Judgement scenario quiz · PDF #984

Interview topic: Describe handling customer-impacting incidents.

A customer-facing service is failing during a recent release. Several engineers start changing unrelated settings, and nobody owns communication or the recovery decision.

Which incident response is strongest?

A. Let all responders independently change production without coordination.
B. Treat finding one person to blame as the incident’s success criterion.
C. Assign incident roles, assess impact, coordinate a safe mitigation, and preserve a timeline for follow-up learning.
D. Delay mitigation until one engineer proves the complete root cause.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
