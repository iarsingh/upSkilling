---
date: 2029-03-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0752
---

Previous quiz answer — Linux, Networking & Security · PDF #751
Topic: What is Linux namespace?
Which change most directly reduces the potential host impact?

B. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.

Why: Namespaces and cgroups provide isolation and resource accounting, but privileged access can undermine the boundary. Capabilities, syscall controls and mandatory access control can restrict behavior; they must be tested with application requirements.

Practical takeaway: Review host mounts, runtime sockets, capabilities and privilege settings as part of deployment policy.

Today's Linux, Networking & Security scenario quiz · PDF #752

Interview topic: Explain cgroups.

A compromised container runs as root, has broad Linux capabilities and can access the host runtime socket.

Which change most directly reduces the potential host impact?

A. Assume a separate process namespace alone prevents all host compromise.
B. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.
C. Add application replicas without changing privileges.
D. Keep the runtime socket mounted but rename its path.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
