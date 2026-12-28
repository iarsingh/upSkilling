---
date: 2027-11-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0090
---

Previous quiz answer — MLOps · PDF #89
Topic: Explain batch scoring pipelines.
Which design best supports safe workflow recovery?

C. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.

Why: Orchestration coordinates dependencies and retries, but safe side effects still require deliberate design. Cache keys must reflect relevant code, data and configuration; a cached result is valid only under those inputs.

Practical takeaway: Test a crash after output creation but before the orchestrator records success.

Today's MLOps scenario quiz · PDF #90

Interview topic: What is pipeline caching?

A release pipeline is fast, but the smoke test never exercises the database path that repeatedly breaks after deployment.

Which improvement most directly increases useful release confidence?

A. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.
B. Add more copies of an unrelated passing unit test.
C. Ignore the failing integration test because it slows the pipeline.
D. Treat a green build as proof of all production behavior.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
