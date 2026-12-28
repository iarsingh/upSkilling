---
date: 2029-07-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0350
---

Previous quiz answer — CI/CD & GitOps · PDF #349
Topic: What is automated rollback?
Which rollout control best limits customer impact?

A. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's CI/CD & GitOps scenario quiz · PDF #350

Interview topic: Explain release strategies.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Compare only the number of deployment steps completed.
B. Continue to full traffic because the build passed.
C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
D. Rebuild a different artifact during promotion without repeating validation.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
