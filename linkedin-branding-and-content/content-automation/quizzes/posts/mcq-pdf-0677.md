---
date: 2031-08-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0677
---

Previous quiz answer — Linux, Networking & Security · PDF #676
Topic: Explain SELinux.
Which change most directly reduces the potential host impact?

C. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.

Why: Namespaces and cgroups provide isolation and resource accounting, but privileged access can undermine the boundary. Capabilities, syscall controls and mandatory access control can restrict behavior; they must be tested with application requirements.

Practical takeaway: Review host mounts, runtime sockets, capabilities and privilege settings as part of deployment policy.

Today's Linux, Networking & Security scenario quiz · PDF #677

Interview topic: What is AppArmor?

A compromised container runs as root, has broad Linux capabilities and can access the host runtime socket.

Which change most directly reduces the potential host impact?

A. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.
B. Assume a separate process namespace alone prevents all host compromise.
C. Keep the runtime socket mounted but rename its path.
D. Add application replicas without changing privileges.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
