---
date: 2028-12-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0684
---

Previous quiz answer — Linux, Networking & Security · PDF #683
Topic: What is SSO?
Which access design best reduces this exposure?

D. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's Linux, Networking & Security scenario quiz · PDF #684

Interview topic: Explain VPN.

An HTTPS client rejects a server certificate after renewal. The service is reachable over TCP, and a teammate suggests permanently disabling verification.

What should the team do instead?

A. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.
B. Copy a private key into application logs to simplify debugging.
C. Disable all certificate validation permanently.
D. Assume an open TCP port proves the server identity is valid.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
