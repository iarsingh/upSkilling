---
date: 2028-01-11
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0331
---

Previous quiz answer — CI/CD & GitOps · PDF #330
Topic: Explain infrastructure pipeline.
Which improvement most directly increases useful release confidence?

A. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #331

Interview topic: What is build reproducibility?

A critical issue is reported in a transitive dependency, but teams cannot identify which deployed artifacts contain it.

Which evidence most directly supports impact triage?

A. Link a component inventory and scan findings to deployed artifact identities, then assess affected versions and exposure.
B. Use only the count of build steps to infer dependency safety.
C. Treat the absence of a failed unit test as a complete vulnerability assessment.
D. Assume a successful signature verification proves there are no vulnerabilities.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
