---
date: 2029-03-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0304
---

Previous quiz answer — CI/CD & GitOps · PDF #303
Topic: What is regression testing?
Which improvement most directly increases useful release confidence?

A. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #304

Interview topic: Explain pipeline parallelism.

An untrusted pull request can modify code executed by a build job that also has production credentials.

Which boundary should be enforced?

A. Mask secrets in logs while allowing the untrusted script to read them.
B. Assume a self-hosted runner is isolated after every build without checking cleanup.
C. Share one permanent administrator credential among all jobs.
D. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
