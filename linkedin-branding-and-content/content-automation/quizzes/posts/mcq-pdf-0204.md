---
date: 2027-09-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0204
---

Previous quiz answer — Containers · PDF #203
Topic: Difference between VM and container?
Which correction is most accurate?

C. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Why: Operating-system containers share a kernel boundary, whereas virtual machines generally run guest kernels under a hypervisor. Security also depends on runtime privileges, host hardening, isolation and image provenance.

Practical takeaway: Document the runtime threat boundary instead of treating packaging as a complete security control.

Today's Containers scenario quiz · PDF #204

Interview topic: What is Docker Engine?

A team packages an application and dependencies into a container, then assumes the container supplies its own independent kernel like a virtual machine.

Which correction is most accurate?

A. Every container boots a separate guest kernel by definition.
B. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.
C. Packaging an image alone guarantees a secure runtime configuration.
D. Containerization removes the need for host patching.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
