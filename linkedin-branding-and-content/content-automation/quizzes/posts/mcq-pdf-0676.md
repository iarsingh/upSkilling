---
date: 2028-12-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0676
---

Previous quiz answer — Linux, Networking & Security · PDF #675
Topic: What is nftables?
Which diagnostic sequence best narrows the failing layer?

A. Check the destination and port, listening socket, route and policy along the actual client-to-service path.

Why: Name resolution, routing, transport reachability and application responses are separate layers. Firewalls may treat protocols differently, and return paths matter. Collect evidence from the affected source and destination.

Practical takeaway: Use a minimal port-level test and inspect policy or packet evidence before making broad network changes.

Today's Linux, Networking & Security scenario quiz · PDF #676

Interview topic: Explain SELinux.

A compromised container runs as root, has broad Linux capabilities and can access the host runtime socket.

Which change most directly reduces the potential host impact?

A. Add application replicas without changing privileges.
B. Assume a separate process namespace alone prevents all host compromise.
C. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.
D. Keep the runtime socket mounted but rename its path.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
