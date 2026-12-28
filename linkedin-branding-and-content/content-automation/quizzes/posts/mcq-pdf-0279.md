---
date: 2029-01-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0279
---

Previous quiz answer — CI/CD & GitOps · PDF #278
Topic: Explain Azure DevOps pipelines.
Which boundary should be enforced?

B. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.

Why: A workflow runner executes submitted code. Log masking cannot stop a script from exfiltrating a secret it can read. Separate trust levels, constrain identity and ensure runner isolation and cleanup match the workload.

Practical takeaway: Test a fork or untrusted branch path to verify that privileged secrets and internal network access are unavailable.

Today's CI/CD & GitOps scenario quiz · PDF #279

Interview topic: What is ArgoCD?

An operator hotfixes a Kubernetes Deployment directly, but the GitOps controller restores the previous configuration.

Why does this happen, and how should the intended change be retained?

A. GitOps permanently disables every manual API operation.
B. The controller uses the newest local YAML file on any engineer’s laptop.
C. The controller reconciles declared desired state; record the intended change in the approved source of truth.
D. Deleting the Git repository is the normal way to retain a hotfix.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
