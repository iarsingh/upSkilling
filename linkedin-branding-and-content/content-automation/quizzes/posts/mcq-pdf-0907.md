---
date: 2033-02-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0907
---

Previous quiz answer — SRE & Engineering Judgement · PDF #906
Topic: Describe Kubernetes RBAC troubleshooting.
Which adjustment best reduces unnecessary access?

D. Use a dedicated identity and a narrowly scoped role and binding for the required resource operations.

Why: Namespaces organize resources but do not automatically provide every security boundary. Authorization is determined by identity and granted permissions. Separate sensitive credentials from ordinary configuration and restrict access to both as needed.

Practical takeaway: Exercise an allowed action and a forbidden action using the workload identity.

Today's SRE & Engineering Judgement scenario quiz · PDF #907

Interview topic: Explain image vulnerability remediation.

A team is preparing a production platform. It has working deployment scripts but no agreed identity boundary, release evidence or recovery objective.

Which foundation should be established before broad rollout?

A. Use a shared administrator account and rely on manual memory for recovery.
B. Choose more tools without identifying owners or service requirements.
C. Define scoped identity, trusted release artifacts, observable service objectives and a tested recovery path for the target workload.
D. Call the design production-ready solely because one deployment succeeded.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
