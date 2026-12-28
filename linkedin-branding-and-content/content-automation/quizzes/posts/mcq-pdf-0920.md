---
date: 2033-03-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0920
---

Previous quiz answer — SRE & Engineering Judgement · PDF #919
Topic: Explain reducing infrastructure costs.
What should the team do first?

D. Attribute costs to workloads, measure utilization and demand, then evaluate rightsizing, idle cleanup and purchasing options against reliability needs.

Why: Cost reduction starts with allocation and measurement. Commitments suit predictable demand; interruptible capacity requires interruption-tolerant work. Quotas and resource limits constrain growth and should be managed before peak events.

Practical takeaway: Report cost per useful business unit and validate that changes preserve service objectives.

Today's SRE & Engineering Judgement scenario quiz · PDF #920

Interview topic: Describe a monitoring dashboard you built.

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Assume that healthy hosts imply correct application responses.
B. Measure only whether the dashboard URL loads.
C. Add more copies of the same CPU graph.
D. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
