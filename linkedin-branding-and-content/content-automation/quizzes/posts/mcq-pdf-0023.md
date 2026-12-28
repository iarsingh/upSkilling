---
date: 2027-03-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0023
---

Previous quiz answer — MLOps · PDF #22
Topic: Explain blue-green deployment.
Which rollout control best limits customer impact?

B. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's MLOps scenario quiz · PDF #23

Interview topic: What is model rollback?

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
B. Compare only the number of deployment steps completed.
C. Continue to full traffic because the build passed.
D. Rebuild a different artifact during promotion without repeating validation.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
