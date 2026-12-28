---
date: 2027-12-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0307
---

Previous quiz answer — CI/CD & GitOps · PDF #306
Topic: Explain approval workflows.
Which improvement most directly increases useful release confidence?

D. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #307

Interview topic: What is pipeline caching?

A release pipeline is fast, but the smoke test never exercises the database path that repeatedly breaks after deployment.

Which improvement most directly increases useful release confidence?

A. Add more copies of an unrelated passing unit test.
B. Treat a green build as proof of all production behavior.
C. Ignore the failing integration test because it slows the pipeline.
D. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
