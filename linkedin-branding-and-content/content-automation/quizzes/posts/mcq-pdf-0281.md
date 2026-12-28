---
date: 2029-02-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0281
---

Previous quiz answer — CI/CD & GitOps · PDF #280
Topic: Explain Argo Workflows.
Why does this happen, and how should the intended change be retained?

C. The controller reconciles declared desired state; record the intended change in the approved source of truth.

Why: Reconciliation compares live resources with declared desired state. Emergency changes need an explicit process to update that state and preserve an audit trail. The source of truth and reconciliation policy should be documented.

Practical takeaway: After emergency recovery, reconcile the durable configuration so the next sync does not undo the fix.

Today's CI/CD & GitOps scenario quiz · PDF #281

Interview topic: What is FluxCD?

An operator hotfixes a Kubernetes Deployment directly, but the GitOps controller restores the previous configuration.

Why does this happen, and how should the intended change be retained?

A. The controller uses the newest local YAML file on any engineer’s laptop.
B. The controller reconciles declared desired state; record the intended change in the approved source of truth.
C. Deleting the Git repository is the normal way to retain a hotfix.
D. GitOps permanently disables every manual API operation.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
