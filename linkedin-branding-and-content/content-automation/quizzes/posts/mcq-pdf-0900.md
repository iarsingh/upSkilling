---
date: 2033-01-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0900
---

Previous quiz answer — SRE & Engineering Judgement · PDF #899
Topic: Explain blue-green deployment implementation.
Which rollout control best limits customer impact?

C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's SRE & Engineering Judgement scenario quiz · PDF #900

Interview topic: Describe canary deployment monitoring.

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Measure only whether the dashboard URL loads.
B. Assume that healthy hosts imply correct application responses.
C. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.
D. Add more copies of the same CPU graph.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
