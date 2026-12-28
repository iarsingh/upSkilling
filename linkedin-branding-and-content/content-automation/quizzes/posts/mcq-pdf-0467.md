---
date: 2028-05-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0467
---

Previous quiz answer — Observability · PDF #466
Topic: Explain alert routing.
Which diagnostic sequence best narrows the failing layer?

C. Check the destination and port, listening socket, route and policy along the actual client-to-service path.

Why: Name resolution, routing, transport reachability and application responses are separate layers. Firewalls may treat protocols differently, and return paths matter. Collect evidence from the affected source and destination.

Practical takeaway: Use a minimal port-level test and inspect policy or packet evidence before making broad network changes.

Today's Observability scenario quiz · PDF #467

Interview topic: What is log aggregation?

A latency alert fires after a release. Several services show errors, but the team has not identified where requests begin to queue or which errors are downstream symptoms.

Which investigation is strongest?

A. Assume the service with the largest log volume must be the root cause.
B. Correlate request timing, dependency errors and release events across the affected path, while checking the quality and sampling of the evidence.
C. Compare unrelated time windows and treat correlation as proof.
D. Increase every timeout before locating the source of waiting.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
