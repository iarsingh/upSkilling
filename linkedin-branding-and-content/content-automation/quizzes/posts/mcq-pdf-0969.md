---
date: 2033-06-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0969
---

Previous quiz answer — SRE & Engineering Judgement · PDF #968
Topic: Describe production traffic migration.
Which rollout control best limits customer impact?

A. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's SRE & Engineering Judgement scenario quiz · PDF #969

Interview topic: Explain zero downtime upgrade strategy.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Continue to full traffic because the build passed.
B. Compare only the number of deployment steps completed.
C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
D. Rebuild a different artifact during promotion without repeating validation.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
