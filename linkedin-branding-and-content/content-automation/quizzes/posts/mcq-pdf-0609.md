---
date: 2031-03-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0609
---

Previous quiz answer — GCP & Cloud · PDF #608
Topic: Explain GCP networking troubleshooting.
Which diagnostic sequence best narrows the failing layer?

B. Check the destination and port, listening socket, route and policy along the actual client-to-service path.

Why: Name resolution, routing, transport reachability and application responses are separate layers. Firewalls may treat protocols differently, and return paths matter. Collect evidence from the affected source and destination.

Practical takeaway: Use a minimal port-level test and inspect policy or packet evidence before making broad network changes.

Today's GCP & Cloud scenario quiz · PDF #609

Interview topic: What is private Google access?

A private workload has no public IP but needs approved outbound access and controlled connectivity to internal services.

Which network design is most defensible?

A. Allow unrestricted inbound traffic to repair any outbound problem.
B. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.
C. Treat NAT as a complete application authorization mechanism.
D. Assume private IP addresses alone enforce every access restriction.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
