---
date: 2027-10-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0246
---

Previous quiz answer — Containers · PDF #245
Topic: Explain logging drivers.
Which explanation should guide the first network check?

A. Loopback refers to the container’s network namespace in the usual isolated setup; verify service addressing, network attachment and published ports.

Why: Network namespaces can have distinct interfaces, loopback and routes. Bridge, host and overlay networking have different semantics. Inspect the actual network configuration and test each hop; avoid changing unrelated settings.

Practical takeaway: Capture the failing destination, resolved address and listening port before modifying network configuration.

Today's Containers scenario quiz · PDF #246

Interview topic: What is sidecar logging?

A containerized service works on the host but cannot reach a peer service using localhost inside its own container.

Which explanation should guide the first network check?

A. Localhost always refers to every other container on the host.
B. A healthy host route proves every container namespace has the same connectivity.
C. Loopback refers to the container’s network namespace in the usual isolated setup; verify service addressing, network attachment and published ports.
D. Changing the logging driver automatically repairs service discovery.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
