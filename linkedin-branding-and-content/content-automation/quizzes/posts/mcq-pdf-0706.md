---
date: 2031-10-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0706
---

Previous quiz answer — Linux, Networking & Security · PDF #705
Topic: What is Vault?
Which rotation design best addresses this failure?

C. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.

Why: Rotation is an end-to-end process involving issuer, delivery, clients and revocation. Different applications reload credentials differently. Limit exposure, record ownership and test both new credential use and old credential rejection.

Practical takeaway: Run a rotation exercise that verifies a real client switches and the old credential is revoked.

Today's Linux, Networking & Security scenario quiz · PDF #706

Interview topic: Explain encryption at rest.

An HTTPS client rejects a server certificate after renewal. The service is reachable over TCP, and a teammate suggests permanently disabling verification.

What should the team do instead?

A. Assume an open TCP port proves the server identity is valid.
B. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.
C. Copy a private key into application logs to simplify debugging.
D. Disable all certificate validation permanently.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
