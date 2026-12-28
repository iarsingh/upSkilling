---
date: 2028-01-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0342
---

Previous quiz answer — CI/CD & GitOps · PDF #341
Topic: What is feature flag?
Which prepared mechanism can reduce impact without requiring a full binary rollback?

C. A tested feature flag that disables the affected path while preserving compatible behavior.

Why: Feature flags separate some release decisions from deployment, but require ownership, tests and eventual cleanup. Disabling a flag may not reverse persisted side effects, and it is not a substitute for access control.

Practical takeaway: Test the on and off paths and define what data changes a flag cannot undo.

Today's CI/CD & GitOps scenario quiz · PDF #342

Interview topic: Explain LaunchDarkly.

A newly deployed feature causes a business regression, while the rest of the release is healthy.

Which prepared mechanism can reduce impact without requiring a full binary rollback?

A. A tested feature flag that disables the affected path while preserving compatible behavior.
B. An untested configuration toggle whose side effects are unknown.
C. Deleting release history to hide the regression.
D. A flag treated as a replacement for authorization on sensitive actions.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
