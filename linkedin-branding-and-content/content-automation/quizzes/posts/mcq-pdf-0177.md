---
date: 2028-06-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0177
---

Previous quiz answer — Kubernetes · PDF #176
Topic: Explain pod security standards.
Which change most directly reduces the potential host impact?

D. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.

Why: Namespaces and cgroups provide isolation and resource accounting, but privileged access can undermine the boundary. Capabilities, syscall controls and mandatory access control can restrict behavior; they must be tested with application requirements.

Practical takeaway: Review host mounts, runtime sockets, capabilities and privilege settings as part of deployment policy.

Today's Kubernetes scenario quiz · PDF #177

Interview topic: What is admission controller?

A platform team wants to reject new workloads that violate a required policy before those objects are admitted.

Which design enforces that requirement at the Kubernetes API boundary?

A. Rely only on a chart README that developers may not read.
B. Run a weekly report and treat it as a synchronous deployment gate.
C. Use a mutating step and assume every resulting object is valid without validation.
D. Use a validating admission policy or controller with clear rules, failure behavior and tested exceptions.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
