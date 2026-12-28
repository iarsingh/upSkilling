---
date: 2028-11-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0243
---

Previous quiz answer — Containers · PDF #242
Topic: What is docker exec?
Which correction is most accurate?

D. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Why: Operating-system containers share a kernel boundary, whereas virtual machines generally run guest kernels under a hypervisor. Security also depends on runtime privileges, host hardening, isolation and image provenance.

Practical takeaway: Document the runtime threat boundary instead of treating packaging as a complete security control.

Today's Containers scenario quiz · PDF #243

Interview topic: Explain docker inspect.

A containerized service works on the host but cannot reach a peer service using localhost inside its own container.

Which explanation should guide the first network check?

A. Loopback refers to the container’s network namespace in the usual isolated setup; verify service addressing, network attachment and published ports.
B. Localhost always refers to every other container on the host.
C. A healthy host route proves every container namespace has the same connectivity.
D. Changing the logging driver automatically repairs service discovery.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
