---
date: 2028-01-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0348
---

Previous quiz answer — CI/CD & GitOps · PDF #347
Topic: What is CI/CD for ML?
Which improvement most directly increases useful release confidence?

A. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #348

Interview topic: Explain model deployment automation.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Rebuild a different artifact during promotion without repeating validation.
B. Continue to full traffic because the build passed.
C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
D. Compare only the number of deployment steps completed.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
