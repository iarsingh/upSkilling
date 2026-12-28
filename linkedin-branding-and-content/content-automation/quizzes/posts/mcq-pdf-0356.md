---
date: 2029-07-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0356
---

Previous quiz answer — CI/CD & GitOps · PDF #355
Topic: What is infra drift?
What should happen before apply?

D. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.

Why: A plan describes proposed changes under current configuration and state; reviewers must understand destructive actions. Provider behavior, identity changes and lifecycle settings can trigger replacement. Verify backups and avoid assuming every change is reversible.

Practical takeaway: Review the exact plan artifact and ensure the approved inputs are the ones applied.

Today's CI/CD & GitOps scenario quiz · PDF #356

Interview topic: Explain pipeline scalability.

An untrusted pull request can modify code executed by a build job that also has production credentials.

Which boundary should be enforced?

A. Share one permanent administrator credential among all jobs.
B. Assume a self-hosted runner is isolated after every build without checking cleanup.
C. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.
D. Mask secrets in logs while allowing the untrusted script to read them.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
