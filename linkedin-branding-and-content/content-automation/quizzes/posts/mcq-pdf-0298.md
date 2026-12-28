---
date: 2029-03-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0298
---

Previous quiz answer — CI/CD & GitOps · PDF #297
Topic: What is static code analysis?
Which improvement most directly increases useful release confidence?

C. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #298

Interview topic: Explain SonarQube.

A release pipeline is fast, but the smoke test never exercises the database path that repeatedly breaks after deployment.

Which improvement most directly increases useful release confidence?

A. Treat a green build as proof of all production behavior.
B. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.
C. Add more copies of an unrelated passing unit test.
D. Ignore the failing integration test because it slows the pipeline.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
