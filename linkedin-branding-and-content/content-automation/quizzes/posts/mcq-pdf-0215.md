---
date: 2028-09-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0215
---

Previous quiz answer — Containers · PDF #214
Topic: What is OCI?
Which correction is most accurate?

D. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Why: Operating-system containers share a kernel boundary, whereas virtual machines generally run guest kernels under a hypervisor. Security also depends on runtime privileges, host hardening, isolation and image provenance.

Practical takeaway: Document the runtime threat boundary instead of treating packaging as a complete security control.

Today's Containers scenario quiz · PDF #215

Interview topic: Explain container networking.

A client can resolve a service name but times out when connecting. The service works from another network segment.

Which diagnostic sequence best narrows the failing layer?

A. Assume successful DNS resolution guarantees a working TCP connection.
B. Treat failed ICMP alone as proof that the application’s TCP port is unreachable.
C. Reconfigure every network component simultaneously.
D. Check the destination and port, listening socket, route and policy along the actual client-to-service path.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
