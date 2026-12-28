---
date: 2028-12-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0263
---

Previous quiz answer — CI/CD & GitOps · PDF #262
Topic: Explain CI pipeline.
Which improvement most directly increases useful release confidence?

D. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #263

Interview topic: What is CD?

A team deploys more often but customer-impacting failures also rise. Leadership asks whether faster deployment alone proves delivery performance improved.

Which measurement approach is strongest?

A. Shorten reported recovery time by excluding difficult incidents without disclosure.
B. Compare unrelated teams’ raw numbers without understanding their systems.
C. Assess delivery speed together with stability and recovery measures, using consistent definitions and context.
D. Use deployment count as the sole measure of engineering quality.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
