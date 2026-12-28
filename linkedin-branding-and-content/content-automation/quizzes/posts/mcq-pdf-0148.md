---
date: 2028-03-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0148
---

Previous quiz answer — Kubernetes · PDF #147
Topic: What is rolling update?
Which rollout control best limits customer impact?

D. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's Kubernetes scenario quiz · PDF #148

Interview topic: Explain rollback in Kubernetes.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Continue to full traffic because the build passed.
B. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
C. Compare only the number of deployment steps completed.
D. Rebuild a different artifact during promotion without repeating validation.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
