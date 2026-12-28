---
date: 2031-10-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0699
---

Previous quiz answer — Linux, Networking & Security · PDF #698
Topic: Explain ping troubleshooting.
Which diagnostic sequence best narrows the failing layer?

C. Check the destination and port, listening socket, route and policy along the actual client-to-service path.

Why: Name resolution, routing, transport reachability and application responses are separate layers. Firewalls may treat protocols differently, and return paths matter. Collect evidence from the affected source and destination.

Practical takeaway: Use a minimal port-level test and inspect policy or packet evidence before making broad network changes.

Today's Linux, Networking & Security scenario quiz · PDF #699

Interview topic: What is DNS propagation?

A hostname resolves differently inside the private network and from a public resolver. Only internal clients should reach the private endpoint.

What should the investigation check?

A. Treat a successful ping to an unrelated IP as proof that DNS is correct.
B. Change TLS verification settings to repair name resolution.
C. Inspect the intended DNS view, authoritative records, caching and client resolver path before changing the application.
D. Assume every resolver must always return the same address.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
