---
date: 2028-09-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0224
---

Previous quiz answer — Containers · PDF #223
Topic: Explain namespaces in Linux.
Which change most directly reduces the potential host impact?

C. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.

Why: Namespaces and cgroups provide isolation and resource accounting, but privileged access can undermine the boundary. Capabilities, syscall controls and mandatory access control can restrict behavior; they must be tested with application requirements.

Practical takeaway: Review host mounts, runtime sockets, capabilities and privilege settings as part of deployment policy.

Today's Containers scenario quiz · PDF #224

Interview topic: What are cgroups?

A compromised container runs as root, has broad Linux capabilities and can access the host runtime socket.

Which change most directly reduces the potential host impact?

A. Keep the runtime socket mounted but rename its path.
B. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.
C. Add application replicas without changing privileges.
D. Assume a separate process namespace alone prevents all host compromise.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
