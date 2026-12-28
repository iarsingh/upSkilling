---
date: 2029-09-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0954
---

Previous quiz answer — SRE & Engineering Judgement · PDF #953
Topic: Explain an enterprise DevOps transformation.
Which plan better controls migration risk?

C. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.

Why: Migrations change more than hosting. Validate data, networking, identity, dependencies and operations. Some state changes cannot be simply rolled back; plan forward recovery and reconciliation where needed.

Practical takeaway: Define a measurable stop condition and rehearse a representative cutover before production.

Today's SRE & Engineering Judgement scenario quiz · PDF #954

Interview topic: Describe implementing GitOps at scale.

An operator hotfixes a Kubernetes Deployment directly, but the GitOps controller restores the previous configuration.

Why does this happen, and how should the intended change be retained?

A. GitOps permanently disables every manual API operation.
B. The controller uses the newest local YAML file on any engineer’s laptop.
C. Deleting the Git repository is the normal way to retain a hotfix.
D. The controller reconciles declared desired state; record the intended change in the approved source of truth.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
