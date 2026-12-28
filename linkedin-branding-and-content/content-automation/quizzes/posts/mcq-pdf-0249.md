---
date: 2028-11-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0249
---

Previous quiz answer — Containers · PDF #248
Topic: What is Docker daemon?
Which correction is most accurate?

A. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Why: Operating-system containers share a kernel boundary, whereas virtual machines generally run guest kernels under a hypervisor. Security also depends on runtime privileges, host hardening, isolation and image provenance.

Practical takeaway: Document the runtime threat boundary instead of treating packaging as a complete security control.

Today's Containers scenario quiz · PDF #249

Interview topic: Explain runtime security.

A compromised container runs as root, has broad Linux capabilities and can access the host runtime socket.

Which change most directly reduces the potential host impact?

A. Assume a separate process namespace alone prevents all host compromise.
B. Add application replicas without changing privileges.
C. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.
D. Keep the runtime socket mounted but rename its path.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
