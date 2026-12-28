---
date: 2028-01-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0327
---

Previous quiz answer — CI/CD & GitOps · PDF #326
Topic: Explain OPA.
Which change makes the control enforceable?

C. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.

Why: Policy enforcement requires a decision that affects resource admission or promotion. Roll out rules carefully, verify allowed and denied paths, and make exceptions accountable, scoped and time-bounded.

Practical takeaway: Test the actual deployment failure path; the presence of a policy file does not establish enforcement.

Today's CI/CD & GitOps scenario quiz · PDF #327

Interview topic: What is CI/CD anti-pattern?

A release pipeline is fast, but the smoke test never exercises the database path that repeatedly breaks after deployment.

Which improvement most directly increases useful release confidence?

A. Ignore the failing integration test because it slows the pipeline.
B. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.
C. Add more copies of an unrelated passing unit test.
D. Treat a green build as proof of all production behavior.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
