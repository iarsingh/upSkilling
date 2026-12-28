---
date: 2029-02-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0286
---

Previous quiz answer — CI/CD & GitOps · PDF #285
Topic: What are pipeline stages?
Which improvement most directly increases useful release confidence?

D. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #286

Interview topic: Explain artifact repositories.

The release team tests an image by tag, but the tag is overwritten before production deploys.

Which release practice preserves artifact identity?

A. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.
B. Treat a mutable latest tag as an immutable identifier.
C. Rebuild the image independently in each environment and assume the bytes match.
D. Rely on the repository name alone to establish trust.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
