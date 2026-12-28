---
date: 2028-01-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0343
---

Previous quiz answer — CI/CD & GitOps · PDF #342
Topic: Explain LaunchDarkly.
Which prepared mechanism can reduce impact without requiring a full binary rollback?

A. A tested feature flag that disables the affected path while preserving compatible behavior.

Why: Feature flags separate some release decisions from deployment, but require ownership, tests and eventual cleanup. Disabling a flag may not reverse persisted side effects, and it is not a substitute for access control.

Practical takeaway: Test the on and off paths and define what data changes a flag cannot undo.

Today's CI/CD & GitOps scenario quiz · PDF #343

Interview topic: What is chaos deployment testing?

A newly deployed feature causes a business regression, while the rest of the release is healthy.

Which prepared mechanism can reduce impact without requiring a full binary rollback?

A. A flag treated as a replacement for authorization on sensitive actions.
B. A tested feature flag that disables the affected path while preserving compatible behavior.
C. An untested configuration toggle whose side effects are unknown.
D. Deleting release history to hide the regression.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
