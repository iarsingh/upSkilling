---
date: 2032-07-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0824
---

Previous quiz answer — System Design · PDF #823
Topic: What is blue-green architecture?
Which rollout control best limits customer impact?

C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's System Design scenario quiz · PDF #824

Interview topic: Explain canary analysis.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Continue to full traffic because the build passed.
B. Rebuild a different artifact during promotion without repeating validation.
C. Compare only the number of deployment steps completed.
D. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
