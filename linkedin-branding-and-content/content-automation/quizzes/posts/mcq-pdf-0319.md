---
date: 2027-12-30
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0319
---

Previous quiz answer — CI/CD & GitOps · PDF #318
Topic: Explain progressive delivery.
Which rollout control best limits customer impact?

B. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's CI/CD & GitOps scenario quiz · PDF #319

Interview topic: What is Argo Rollouts?

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Compare only the number of deployment steps completed.
B. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
C. Rebuild a different artifact during promotion without repeating validation.
D. Continue to full traffic because the build passed.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
