---
date: 2029-06-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0340
---

Previous quiz answer — CI/CD & GitOps · PDF #339
Topic: What is deployment freeze?
Which prepared mechanism can reduce impact without requiring a full binary rollback?

B. A tested feature flag that disables the affected path while preserving compatible behavior.

Why: Feature flags separate some release decisions from deployment, but require ownership, tests and eventual cleanup. Disabling a flag may not reverse persisted side effects, and it is not a substitute for access control.

Practical takeaway: Test the on and off paths and define what data changes a flag cannot undo.

Today's CI/CD & GitOps scenario quiz · PDF #340

Interview topic: Explain rollback automation.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Continue to full traffic because the build passed.
B. Rebuild a different artifact during promotion without repeating validation.
C. Compare only the number of deployment steps completed.
D. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
