---
date: 2029-08-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0914
---

Previous quiz answer — SRE & Engineering Judgement · PDF #913
Topic: Explain a load balancer issue.
Which layered response best protects the service?

B. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.

Why: Load balancing distributes traffic; filtering, caching, throttling and authorization have different purposes. Apply controls at appropriate boundaries and verify that they do not block legitimate traffic or expose private responses.

Practical takeaway: Monitor accepted and rejected traffic by relevant dimensions and retain a safe rollback for overly broad rules.

Today's SRE & Engineering Judgement scenario quiz · PDF #914

Interview topic: Describe SSL certificate outage handling.

An HTTPS client rejects a server certificate after renewal. The service is reachable over TCP, and a teammate suggests permanently disabling verification.

What should the team do instead?

A. Disable all certificate validation permanently.
B. Copy a private key into application logs to simplify debugging.
C. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.
D. Assume an open TCP port proves the server identity is valid.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
