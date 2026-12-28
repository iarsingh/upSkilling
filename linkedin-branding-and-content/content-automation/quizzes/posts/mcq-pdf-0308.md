---
date: 2027-12-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0308
---

Previous quiz answer — CI/CD & GitOps · PDF #307
Topic: What is pipeline caching?
Which improvement most directly increases useful release confidence?

D. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #308

Interview topic: Explain self-hosted runners.

An untrusted pull request can modify code executed by a build job that also has production credentials.

Which boundary should be enforced?

A. Share one permanent administrator credential among all jobs.
B. Assume a self-hosted runner is isolated after every build without checking cleanup.
C. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.
D. Mask secrets in logs while allowing the untrusted script to read them.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
