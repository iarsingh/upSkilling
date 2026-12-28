---
date: 2027-09-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0206
---

Previous quiz answer — Containers · PDF #205
Topic: Explain Docker architecture.
Which correction is most accurate?

B. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Why: Operating-system containers share a kernel boundary, whereas virtual machines generally run guest kernels under a hypervisor. Security also depends on runtime privileges, host hardening, isolation and image provenance.

Practical takeaway: Document the runtime threat boundary instead of treating packaging as a complete security control.

Today's Containers scenario quiz · PDF #206

Interview topic: What is Dockerfile?

A team packages an application and dependencies into a container, then assumes the container supplies its own independent kernel like a virtual machine.

Which correction is most accurate?

A. Packaging an image alone guarantees a secure runtime configuration.
B. Containerization removes the need for host patching.
C. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.
D. Every container boots a separate guest kernel by definition.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
