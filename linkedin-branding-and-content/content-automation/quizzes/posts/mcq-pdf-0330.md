---
date: 2028-01-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0330
---

Previous quiz answer — CI/CD & GitOps · PDF #329
Topic: What is release management?
Which practice most directly reduces integration risk?

B. Integrate small changes frequently with automated checks and explicit review of conflicting intent.

Why: Frequent integration reduces divergence and shortens feedback loops. Branching strategies trade isolation against integration cost; the choice must fit release needs. Conflict resolution requires understanding intended behavior, not just producing syntactically valid code.

Practical takeaway: Keep changes small enough that reviewers can explain their behavior and rollback implications.

Today's CI/CD & GitOps scenario quiz · PDF #330

Interview topic: Explain infrastructure pipeline.

A release pipeline is fast, but the smoke test never exercises the database path that repeatedly breaks after deployment.

Which improvement most directly increases useful release confidence?

A. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.
B. Treat a green build as proof of all production behavior.
C. Ignore the failing integration test because it slows the pipeline.
D. Add more copies of an unrelated passing unit test.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
