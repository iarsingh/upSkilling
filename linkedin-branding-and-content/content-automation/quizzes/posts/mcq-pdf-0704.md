---
date: 2031-10-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0704
---

Previous quiz answer — Linux, Networking & Security · PDF #703
Topic: What is mTLS?
What should the team do instead?

D. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.

Why: Encrypted transport and peer authentication are related but distinct. Certificate validation checks trusted identity and context, not just connectivity. Preserve secret-key handling and test renewal behavior.

Practical takeaway: Monitor expiry and automate a renewal check that exercises a real validating client.

Today's Linux, Networking & Security scenario quiz · PDF #704

Interview topic: Explain secrets management.

A service credential is rotated in the secret store, but long-running clients continue using the previous value and begin failing.

Which rotation design best addresses this failure?

A. Keep all historical credentials valid forever.
B. Update the store and assume every client automatically reloads it.
C. Commit the replacement credential to source control for easier rollout.
D. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
