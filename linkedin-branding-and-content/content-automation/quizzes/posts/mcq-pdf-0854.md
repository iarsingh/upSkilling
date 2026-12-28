---
date: 2029-06-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0854
---

Previous quiz answer — System Design · PDF #853
Topic: What is traffic shaping?
Which policy better protects fairness and total capacity?

C. Combine trusted per-tenant limits with an overall service-capacity limit and defined burst behavior.

Why: Per-tenant limits isolate demand, while a global limit protects shared capacity. Choose burst allowance, enforcement consistency and failure behavior deliberately. Bind the key to a trusted identity rather than uncontrolled user input.

Practical takeaway: Monitor accepted and rejected requests by tenant and test distributed enforcement behavior.

Today's System Design scenario quiz · PDF #854

Interview topic: Explain zero downtime deployment.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
B. Continue to full traffic because the build passed.
C. Compare only the number of deployment steps completed.
D. Rebuild a different artifact during promotion without repeating validation.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
