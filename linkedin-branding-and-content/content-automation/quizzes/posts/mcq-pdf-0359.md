---
date: 2028-02-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0359
---

Previous quiz answer — CI/CD & GitOps · PDF #358
Topic: Explain polyrepo pipelines.
Which practice most directly reduces integration risk?

A. Integrate small changes frequently with automated checks and explicit review of conflicting intent.

Why: Frequent integration reduces divergence and shortens feedback loops. Branching strategies trade isolation against integration cost; the choice must fit release needs. Conflict resolution requires understanding intended behavior, not just producing syntactically valid code.

Practical takeaway: Keep changes small enough that reviewers can explain their behavior and rollback implications.

Today's CI/CD & GitOps scenario quiz · PDF #359

Interview topic: What are common GitOps interview scenarios?

An operator hotfixes a Kubernetes Deployment directly, but the GitOps controller restores the previous configuration.

Why does this happen, and how should the intended change be retained?

A. The controller uses the newest local YAML file on any engineer’s laptop.
B. Deleting the Git repository is the normal way to retain a hotfix.
C. GitOps permanently disables every manual API operation.
D. The controller reconciles declared desired state; record the intended change in the approved source of truth.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
