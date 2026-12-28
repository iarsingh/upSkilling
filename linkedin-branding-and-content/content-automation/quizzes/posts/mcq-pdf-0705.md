---
date: 2031-10-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0705
---

Previous quiz answer — Linux, Networking & Security · PDF #704
Topic: Explain secrets management.
Which rotation design best addresses this failure?

D. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.

Why: Rotation is an end-to-end process involving issuer, delivery, clients and revocation. Different applications reload credentials differently. Limit exposure, record ownership and test both new credential use and old credential rejection.

Practical takeaway: Run a rotation exercise that verifies a real client switches and the old credential is revoked.

Today's Linux, Networking & Security scenario quiz · PDF #705

Interview topic: What is Vault?

A service credential is rotated in the secret store, but long-running clients continue using the previous value and begin failing.

Which rotation design best addresses this failure?

A. Keep all historical credentials valid forever.
B. Update the store and assume every client automatically reloads it.
C. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.
D. Commit the replacement credential to source control for easier rollout.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
