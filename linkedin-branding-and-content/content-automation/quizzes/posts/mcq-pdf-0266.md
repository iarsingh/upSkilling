---
date: 2028-12-30
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0266
---

Previous quiz answer — CI/CD & GitOps · PDF #265
Topic: What is continuous delivery?
Which improvement most directly increases useful release confidence?

B. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #266

Interview topic: Explain GitOps.

An operator hotfixes a Kubernetes Deployment directly, but the GitOps controller restores the previous configuration.

Why does this happen, and how should the intended change be retained?

A. The controller reconciles declared desired state; record the intended change in the approved source of truth.
B. Deleting the Git repository is the normal way to retain a hotfix.
C. The controller uses the newest local YAML file on any engineer’s laptop.
D. GitOps permanently disables every manual API operation.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
