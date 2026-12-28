---
date: 2031-08-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0678
---

Previous quiz answer — Linux, Networking & Security · PDF #677
Topic: What is AppArmor?
Which change most directly reduces the potential host impact?

A. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.

Why: Namespaces and cgroups provide isolation and resource accounting, but privileged access can undermine the boundary. Capabilities, syscall controls and mandatory access control can restrict behavior; they must be tested with application requirements.

Practical takeaway: Review host mounts, runtime sockets, capabilities and privilege settings as part of deployment policy.

Today's Linux, Networking & Security scenario quiz · PDF #678

Interview topic: Explain PAM.

A workload uses a shared administrator credential to read one service-specific resource. The credential can be reused outside the intended deployment context.

Which access design best reduces this exposure?

A. Keep a permanent administrator key but hide its filename.
B. Use a network address alone as proof of application identity.
C. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.
D. Treat successful authentication as permission for every resource.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
