---
date: 2027-09-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0226
---

Previous quiz answer — Containers · PDF #225
Topic: Explain container security.
Which change most directly reduces the potential host impact?

A. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.

Why: Namespaces and cgroups provide isolation and resource accounting, but privileged access can undermine the boundary. Capabilities, syscall controls and mandatory access control can restrict behavior; they must be tested with application requirements.

Practical takeaway: Review host mounts, runtime sockets, capabilities and privilege settings as part of deployment policy.

Today's Containers scenario quiz · PDF #226

Interview topic: What is rootless Docker?

A team packages an application and dependencies into a container, then assumes the container supplies its own independent kernel like a virtual machine.

Which correction is most accurate?

A. Packaging an image alone guarantees a secure runtime configuration.
B. Containerization removes the need for host patching.
C. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.
D. Every container boots a separate guest kernel by definition.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
