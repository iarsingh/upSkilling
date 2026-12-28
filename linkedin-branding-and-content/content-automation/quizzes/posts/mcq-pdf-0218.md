---
date: 2028-09-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0218
---

Previous quiz answer — Containers · PDF #217
Topic: Explain host networking.
Which explanation should guide the first network check?

B. Loopback refers to the container’s network namespace in the usual isolated setup; verify service addressing, network attachment and published ports.

Why: Network namespaces can have distinct interfaces, loopback and routes. Bridge, host and overlay networking have different semantics. Inspect the actual network configuration and test each hop; avoid changing unrelated settings.

Practical takeaway: Capture the failing destination, resolved address and listening port before modifying network configuration.

Today's Containers scenario quiz · PDF #218

Interview topic: What is overlay networking?

A client can resolve a service name but times out when connecting. The service works from another network segment.

Which diagnostic sequence best narrows the failing layer?

A. Assume successful DNS resolution guarantees a working TCP connection.
B. Check the destination and port, listening socket, route and policy along the actual client-to-service path.
C. Treat failed ICMP alone as proof that the application’s TCP port is unreachable.
D. Reconfigure every network component simultaneously.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
