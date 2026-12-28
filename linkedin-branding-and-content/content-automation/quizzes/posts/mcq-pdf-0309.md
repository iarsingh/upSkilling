---
date: 2027-12-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0309
---

Previous quiz answer — CI/CD & GitOps · PDF #308
Topic: Explain self-hosted runners.
Which boundary should be enforced?

C. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.

Why: A workflow runner executes submitted code. Log masking cannot stop a script from exfiltrating a secret it can read. Separate trust levels, constrain identity and ensure runner isolation and cleanup match the workload.

Practical takeaway: Test a fork or untrusted branch path to verify that privileged secrets and internal network access are unavailable.

Today's CI/CD & GitOps scenario quiz · PDF #309

Interview topic: What is GitOps reconciliation?

An operator hotfixes a Kubernetes Deployment directly, but the GitOps controller restores the previous configuration.

Why does this happen, and how should the intended change be retained?

A. Deleting the Git repository is the normal way to retain a hotfix.
B. The controller reconciles declared desired state; record the intended change in the approved source of truth.
C. The controller uses the newest local YAML file on any engineer’s laptop.
D. GitOps permanently disables every manual API operation.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
