---
date: 2028-02-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0358
---

Previous quiz answer — CI/CD & GitOps · PDF #357
Topic: What is monorepo CI?
Which practice most directly reduces integration risk?

B. Integrate small changes frequently with automated checks and explicit review of conflicting intent.

Why: Frequent integration reduces divergence and shortens feedback loops. Branching strategies trade isolation against integration cost; the choice must fit release needs. Conflict resolution requires understanding intended behavior, not just producing syntactically valid code.

Practical takeaway: Keep changes small enough that reviewers can explain their behavior and rollback implications.

Today's CI/CD & GitOps scenario quiz · PDF #358

Interview topic: Explain polyrepo pipelines.

A long-lived feature branch diverges from the release branch. The team repeatedly resolves large conflicts immediately before deployment.

Which practice most directly reduces integration risk?

A. Integrate small changes frequently with automated checks and explicit review of conflicting intent.
B. Resolve every conflict by choosing one side without understanding behavior.
C. Use version numbers as a replacement for compatibility testing.
D. Keep changes isolated for longer so conflicts grow before review.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
