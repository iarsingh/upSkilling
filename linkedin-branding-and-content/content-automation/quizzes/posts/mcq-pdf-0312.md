---
date: 2027-12-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0312
---

Previous quiz answer — CI/CD & GitOps · PDF #311
Topic: What is sealed secrets?
Which rotation design best addresses this failure?

D. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.

Why: Rotation is an end-to-end process involving issuer, delivery, clients and revocation. Different applications reload credentials differently. Limit exposure, record ownership and test both new credential use and old credential rejection.

Practical takeaway: Run a rotation exercise that verifies a real client switches and the old credential is revoked.

Today's CI/CD & GitOps scenario quiz · PDF #312

Interview topic: Explain secret injection.

A service credential is rotated in the secret store, but long-running clients continue using the previous value and begin failing.

Which rotation design best addresses this failure?

A. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.
B. Update the store and assume every client automatically reloads it.
C. Keep all historical credentials valid forever.
D. Commit the replacement credential to source control for easier rollout.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
