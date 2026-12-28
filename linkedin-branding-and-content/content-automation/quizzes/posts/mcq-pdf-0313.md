---
date: 2027-12-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0313
---

Previous quiz answer — CI/CD & GitOps · PDF #312
Topic: Explain secret injection.
Which rotation design best addresses this failure?

A. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.

Why: Rotation is an end-to-end process involving issuer, delivery, clients and revocation. Different applications reload credentials differently. Limit exposure, record ownership and test both new credential use and old credential rejection.

Practical takeaway: Run a rotation exercise that verifies a real client switches and the old credential is revoked.

Today's CI/CD & GitOps scenario quiz · PDF #313

Interview topic: What is HashiCorp Vault?

A service credential is rotated in the secret store, but long-running clients continue using the previous value and begin failing.

Which rotation design best addresses this failure?

A. Update the store and assume every client automatically reloads it.
B. Keep all historical credentials valid forever.
C. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.
D. Commit the replacement credential to source control for easier rollout.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
