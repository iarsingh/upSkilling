---
date: 2028-02-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0352
---

Previous quiz answer — CI/CD & GitOps · PDF #351
Topic: What are common CI/CD bottlenecks?
Which improvement most directly increases useful release confidence?

A. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #352

Interview topic: Explain artifact promotion.

The release team tests an image by tag, but the tag is overwritten before production deploys.

Which release practice preserves artifact identity?

A. Rely on the repository name alone to establish trust.
B. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.
C. Treat a mutable latest tag as an immutable identifier.
D. Rebuild the image independently in each environment and assume the bytes match.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
