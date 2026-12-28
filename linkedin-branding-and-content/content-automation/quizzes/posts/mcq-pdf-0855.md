---
date: 2032-10-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0855
---

Previous quiz answer — System Design · PDF #854
Topic: Explain zero downtime deployment.
Which rollout control best limits customer impact?

A. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's System Design scenario quiz · PDF #855

Interview topic: What is immutable deployment?

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Compare only the number of deployment steps completed.
B. Rebuild a different artifact during promotion without repeating validation.
C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
D. Continue to full traffic because the build passed.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
