---
date: 2031-10-11
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0701
---

Previous quiz answer — Linux, Networking & Security · PDF #700
Topic: Explain split horizon DNS.
What should the investigation check?

D. Inspect the intended DNS view, authoritative records, caching and client resolver path before changing the application.

Why: Split-horizon DNS can intentionally return different answers by network context. Caches and TTLs affect observed changes. Verify the authoritative data and the actual resolver used by the affected client.

Practical takeaway: Compare answers from the workload’s configured resolver and the relevant authoritative source.

Today's Linux, Networking & Security scenario quiz · PDF #701

Interview topic: What is certificate management?

An HTTPS client rejects a server certificate after renewal. The service is reachable over TCP, and a teammate suggests permanently disabling verification.

What should the team do instead?

A. Assume an open TCP port proves the server identity is valid.
B. Copy a private key into application logs to simplify debugging.
C. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.
D. Disable all certificate validation permanently.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
