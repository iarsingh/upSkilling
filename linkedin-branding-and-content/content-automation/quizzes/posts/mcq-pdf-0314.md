---
date: 2029-04-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0314
---

Previous quiz answer — CI/CD & GitOps · PDF #313
Topic: What is HashiCorp Vault?
Which rotation design best addresses this failure?

C. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.

Why: Rotation is an end-to-end process involving issuer, delivery, clients and revocation. Different applications reload credentials differently. Limit exposure, record ownership and test both new credential use and old credential rejection.

Practical takeaway: Run a rotation exercise that verifies a real client switches and the old credential is revoked.

Today's CI/CD & GitOps scenario quiz · PDF #314

Interview topic: Explain secret rotation.

A service credential is rotated in the secret store, but long-running clients continue using the previous value and begin failing.

Which rotation design best addresses this failure?

A. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.
B. Keep all historical credentials valid forever.
C. Update the store and assume every client automatically reloads it.
D. Commit the replacement credential to source control for easier rollout.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
