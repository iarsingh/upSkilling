---
date: 2029-06-30
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0344
---

Previous quiz answer — CI/CD & GitOps · PDF #343
Topic: What is chaos deployment testing?
Which prepared mechanism can reduce impact without requiring a full binary rollback?

B. A tested feature flag that disables the affected path while preserving compatible behavior.

Why: Feature flags separate some release decisions from deployment, but require ownership, tests and eventual cleanup. Disabling a flag may not reverse persisted side effects, and it is not a substitute for access control.

Practical takeaway: Test the on and off paths and define what data changes a flag cannot undo.

Today's CI/CD & GitOps scenario quiz · PDF #344

Interview topic: Explain pipeline security.

An untrusted pull request can modify code executed by a build job that also has production credentials.

Which boundary should be enforced?

A. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.
B. Assume a self-hosted runner is isolated after every build without checking cleanup.
C. Share one permanent administrator credential among all jobs.
D. Mask secrets in logs while allowing the untrusted script to read them.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
