---
date: 2029-05-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0328
---

Previous quiz answer — CI/CD & GitOps · PDF #327
Topic: What is CI/CD anti-pattern?
Which improvement most directly increases useful release confidence?

B. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's CI/CD & GitOps scenario quiz · PDF #328

Interview topic: Explain environment promotion.

A long-lived feature branch diverges from the release branch. The team repeatedly resolves large conflicts immediately before deployment.

Which practice most directly reduces integration risk?

A. Keep changes isolated for longer so conflicts grow before review.
B. Resolve every conflict by choosing one side without understanding behavior.
C. Use version numbers as a replacement for compatibility testing.
D. Integrate small changes frequently with automated checks and explicit review of conflicting intent.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
