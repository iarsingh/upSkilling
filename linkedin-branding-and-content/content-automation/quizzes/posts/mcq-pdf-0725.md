---
date: 2029-02-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0725
---

Previous quiz answer — Linux, Networking & Security · PDF #724
Topic: Explain SSH hardening.
Which rotation design best addresses this failure?

B. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.

Why: Rotation is an end-to-end process involving issuer, delivery, clients and revocation. Different applications reload credentials differently. Limit exposure, record ownership and test both new credential use and old credential rejection.

Practical takeaway: Run a rotation exercise that verifies a real client switches and the old credential is revoked.

Today's Linux, Networking & Security scenario quiz · PDF #725

Interview topic: What is kernel panic?

A Linux service becomes unavailable after restart. The process exits quickly, but an operator has not checked its unit status, logs or exit code.

Which first response gives the most useful evidence?

A. Reboot repeatedly without preserving the failure evidence.
B. Assume a running service manager means the application is healthy.
C. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.
D. Change several kernel settings before measuring the bottleneck.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
