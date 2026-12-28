---
date: 2032-02-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0757
---

Previous quiz answer — Linux, Networking & Security · PDF #756
Topic: Explain production debugging.
Which first response gives the most useful evidence?

C. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.

Why: System state, process status and logs help distinguish startup configuration, permission, dependency and resource failures. Diagnose the observed failure before tuning. A generic system metric does not identify the application’s root cause by itself.

Practical takeaway: Record the exact timestamp, exit reason and recent change so a corrective action can be tested.

Today's Linux, Networking & Security scenario quiz · PDF #757

Interview topic: What are common networking interview scenarios?

A client can resolve a service name but times out when connecting. The service works from another network segment.

Which diagnostic sequence best narrows the failing layer?

A. Reconfigure every network component simultaneously.
B. Assume successful DNS resolution guarantees a working TCP connection.
C. Check the destination and port, listening socket, route and policy along the actual client-to-service path.
D. Treat failed ICMP alone as proof that the application’s TCP port is unreachable.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
