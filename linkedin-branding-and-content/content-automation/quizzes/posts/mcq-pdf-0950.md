---
date: 2029-09-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0950
---

Previous quiz answer — SRE & Engineering Judgement · PDF #949
Topic: Explain model deployment rollback.
Which rollout control best limits customer impact?

C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's SRE & Engineering Judgement scenario quiz · PDF #950

Interview topic: Describe ML monitoring implementation.

An inference endpoint remains fast and available, but later labels show a sharp quality drop for one customer segment.

Which monitoring design would best expose this failure?

A. Measure only endpoint uptime.
B. Treat average training accuracy as a permanent production guarantee.
C. Collect infrastructure CPU metrics without linking predictions to outcomes.
D. Track delayed outcome quality and segment-level errors alongside latency, failures and data-health signals.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
