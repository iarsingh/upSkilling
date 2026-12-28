---
date: 2032-12-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0886
---

Previous quiz answer — SRE & Engineering Judgement · PDF #885
Topic: Explain a successful automation project.
Which improvement best supports useful adoption?

D. Observe user workflows, provide a supported path with actionable errors, and measure successful task completion and operational outcomes.

Why: A platform is a product for its users. Golden paths should encode useful defaults and guardrails while offering clear ownership and documented escape routes. Adoption and reliability need evidence beyond a polished interface.

Practical takeaway: Measure time to a correctly operating service and review where users abandon the supported path.

Today's SRE & Engineering Judgement scenario quiz · PDF #886

Interview topic: Describe a GitOps implementation.

An operator hotfixes a Kubernetes Deployment directly, but the GitOps controller restores the previous configuration.

Why does this happen, and how should the intended change be retained?

A. The controller reconciles declared desired state; record the intended change in the approved source of truth.
B. The controller uses the newest local YAML file on any engineer’s laptop.
C. GitOps permanently disables every manual API operation.
D. Deleting the Git repository is the normal way to retain a hotfix.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
