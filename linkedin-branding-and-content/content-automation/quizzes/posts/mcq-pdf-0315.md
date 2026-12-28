---
date: 2029-04-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0315
---

Previous quiz answer — CI/CD & GitOps · PDF #314
Topic: Explain secret rotation.
Which rotation design best addresses this failure?

A. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.

Why: Rotation is an end-to-end process involving issuer, delivery, clients and revocation. Different applications reload credentials differently. Limit exposure, record ownership and test both new credential use and old credential rejection.

Practical takeaway: Run a rotation exercise that verifies a real client switches and the old credential is revoked.

Today's CI/CD & GitOps scenario quiz · PDF #315

Interview topic: What is immutable deployment?

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Rebuild a different artifact during promotion without repeating validation.
B. Continue to full traffic because the build passed.
C. Compare only the number of deployment steps completed.
D. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
