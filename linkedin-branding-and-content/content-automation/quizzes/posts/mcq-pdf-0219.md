---
date: 2028-09-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0219
---

Previous quiz answer — Containers · PDF #218
Topic: What is overlay networking?
Which diagnostic sequence best narrows the failing layer?

B. Check the destination and port, listening socket, route and policy along the actual client-to-service path.

Why: Name resolution, routing, transport reachability and application responses are separate layers. Firewalls may treat protocols differently, and return paths matter. Collect evidence from the affected source and destination.

Practical takeaway: Use a minimal port-level test and inspect policy or packet evidence before making broad network changes.

Today's Containers scenario quiz · PDF #219

Interview topic: Explain Docker volumes.

A stateful application restarts successfully but loses files written only to its container’s writable layer.

Which design best meets a requirement to retain that data across replacement?

A. Assume every container filesystem survives pod replacement.
B. Store the only copy in a tmpfs volume.
C. Increase the replica count without coordinating shared writes.
D. Use storage with the required persistence and access semantics, and test restore and attachment behavior.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
