---
date: 2028-03-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0398
---

Previous quiz answer — Terraform & IaC · PDF #397
Topic: What is secret handling in Terraform?
Which rotation design best addresses this failure?

A. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.

Why: Rotation is an end-to-end process involving issuer, delivery, clients and revocation. Different applications reload credentials differently. Limit exposure, record ownership and test both new credential use and old credential rejection.

Practical takeaway: Run a rotation exercise that verifies a real client switches and the old credential is revoked.

Today's Terraform & IaC scenario quiz · PDF #398

Interview topic: Explain provider authentication.

A service credential is rotated in the secret store, but long-running clients continue using the previous value and begin failing.

Which rotation design best addresses this failure?

A. Commit the replacement credential to source control for easier rollout.
B. Keep all historical credentials valid forever.
C. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.
D. Update the store and assume every client automatically reloads it.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
