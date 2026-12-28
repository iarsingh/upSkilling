---
date: 2031-07-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0666
---

Previous quiz answer — Linux, Networking & Security · PDF #665
Topic: What is HTTP?
Which diagnostic sequence best narrows the failing layer?

D. Check the destination and port, listening socket, route and policy along the actual client-to-service path.

Why: Name resolution, routing, transport reachability and application responses are separate layers. Firewalls may treat protocols differently, and return paths matter. Collect evidence from the affected source and destination.

Practical takeaway: Use a minimal port-level test and inspect policy or packet evidence before making broad network changes.

Today's Linux, Networking & Security scenario quiz · PDF #666

Interview topic: Explain HTTPS.

An HTTPS client rejects a server certificate after renewal. The service is reachable over TCP, and a teammate suggests permanently disabling verification.

What should the team do instead?

A. Assume an open TCP port proves the server identity is valid.
B. Disable all certificate validation permanently.
C. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.
D. Copy a private key into application logs to simplify debugging.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
