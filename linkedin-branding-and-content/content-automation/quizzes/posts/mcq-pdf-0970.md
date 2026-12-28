---
date: 2033-06-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0970
---

Previous quiz answer — SRE & Engineering Judgement · PDF #969
Topic: Explain zero downtime upgrade strategy.
Which rollout control best limits customer impact?

C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's SRE & Engineering Judgement scenario quiz · PDF #970

Interview topic: Describe implementing policy as code.

A required security policy only prints warnings, so a noncompliant resource is still promoted to production.

Which change makes the control enforceable?

A. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.
B. Apply the rule only after the next incident.
C. Let an application silently grant itself the required exception.
D. Change the warning color without changing deployment behavior.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
