---
date: 2031-10-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0703
---

Previous quiz answer — Linux, Networking & Security · PDF #702
Topic: Explain Let’s Encrypt.
What should the team do instead?

A. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.

Why: Encrypted transport and peer authentication are related but distinct. Certificate validation checks trusted identity and context, not just connectivity. Preserve secret-key handling and test renewal behavior.

Practical takeaway: Monitor expiry and automate a renewal check that exercises a real validating client.

Today's Linux, Networking & Security scenario quiz · PDF #703

Interview topic: What is mTLS?

An HTTPS client rejects a server certificate after renewal. The service is reachable over TCP, and a teammate suggests permanently disabling verification.

What should the team do instead?

A. Assume an open TCP port proves the server identity is valid.
B. Disable all certificate validation permanently.
C. Copy a private key into application logs to simplify debugging.
D. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
