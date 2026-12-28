---
date: 2028-09-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0216
---

Previous quiz answer — Containers · PDF #215
Topic: Explain container networking.
Which diagnostic sequence best narrows the failing layer?

D. Check the destination and port, listening socket, route and policy along the actual client-to-service path.

Why: Name resolution, routing, transport reachability and application responses are separate layers. Firewalls may treat protocols differently, and return paths matter. Collect evidence from the affected source and destination.

Practical takeaway: Use a minimal port-level test and inspect policy or packet evidence before making broad network changes.

Today's Containers scenario quiz · PDF #216

Interview topic: What are bridge networks?

A containerized service works on the host but cannot reach a peer service using localhost inside its own container.

Which explanation should guide the first network check?

A. Localhost always refers to every other container on the host.
B. A healthy host route proves every container namespace has the same connectivity.
C. Loopback refers to the container’s network namespace in the usual isolated setup; verify service addressing, network attachment and published ports.
D. Changing the logging driver automatically repairs service discovery.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
