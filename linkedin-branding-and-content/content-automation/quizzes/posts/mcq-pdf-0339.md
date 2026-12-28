---
date: 2028-01-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0339
---

Previous quiz answer — CI/CD & GitOps · PDF #338
Topic: Explain flaky tests.
Which improvement most directly increases useful release confidence?

A. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #339

Interview topic: What is deployment freeze?

A newly deployed feature causes a business regression, while the rest of the release is healthy.

Which prepared mechanism can reduce impact without requiring a full binary rollback?

A. A flag treated as a replacement for authorization on sensitive actions.
B. A tested feature flag that disables the affected path while preserving compatible behavior.
C. An untested configuration toggle whose side effects are unknown.
D. Deleting release history to hide the regression.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
