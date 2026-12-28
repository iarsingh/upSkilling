---
date: 2028-01-31
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0351
---

Previous quiz answer — CI/CD & GitOps · PDF #350
Topic: Explain release strategies.
Which rollout control best limits customer impact?

C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's CI/CD & GitOps scenario quiz · PDF #351

Interview topic: What are common CI/CD bottlenecks?

A release pipeline is fast, but the smoke test never exercises the database path that repeatedly breaks after deployment.

Which improvement most directly increases useful release confidence?

A. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.
B. Ignore the failing integration test because it slows the pipeline.
C. Add more copies of an unrelated passing unit test.
D. Treat a green build as proof of all production behavior.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
