---
date: 2028-12-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0664
---

Previous quiz answer — Linux, Networking & Security · PDF #663
Topic: What is DNS?
What should the investigation check?

D. Inspect the intended DNS view, authoritative records, caching and client resolver path before changing the application.

Why: Split-horizon DNS can intentionally return different answers by network context. Caches and TTLs affect observed changes. Verify the authoritative data and the actual resolver used by the affected client.

Practical takeaway: Compare answers from the workload’s configured resolver and the relevant authoritative source.

Today's Linux, Networking & Security scenario quiz · PDF #664

Interview topic: Explain TCP/IP.

A client can resolve a service name but times out when connecting. The service works from another network segment.

Which diagnostic sequence best narrows the failing layer?

A. Check the destination and port, listening socket, route and policy along the actual client-to-service path.
B. Reconfigure every network component simultaneously.
C. Treat failed ICMP alone as proof that the application’s TCP port is unreachable.
D. Assume successful DNS resolution guarantees a working TCP connection.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
