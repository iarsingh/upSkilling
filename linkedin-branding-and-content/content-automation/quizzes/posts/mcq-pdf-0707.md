---
date: 2029-01-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0707
---

Previous quiz answer — Linux, Networking & Security · PDF #706
Topic: Explain encryption at rest.
What should the team do instead?

B. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.

Why: Encrypted transport and peer authentication are related but distinct. Certificate validation checks trusted identity and context, not just connectivity. Preserve secret-key handling and test renewal behavior.

Practical takeaway: Monitor expiry and automate a renewal check that exercises a real validating client.

Today's Linux, Networking & Security scenario quiz · PDF #707

Interview topic: What is encryption in transit?

An HTTPS client rejects a server certificate after renewal. The service is reachable over TCP, and a teammate suggests permanently disabling verification.

What should the team do instead?

A. Copy a private key into application logs to simplify debugging.
B. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.
C. Assume an open TCP port proves the server identity is valid.
D. Disable all certificate validation permanently.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
