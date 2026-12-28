---
date: 2027-11-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0092
---

Previous quiz answer — MLOps · PDF #91
Topic: Explain DAG-based workflows.
Which design best supports safe workflow recovery?

C. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.

Why: Orchestration coordinates dependencies and retries, but safe side effects still require deliberate design. Cache keys must reflect relevant code, data and configuration; a cached result is valid only under those inputs.

Practical takeaway: Test a crash after output creation but before the orchestrator records success.

Today's MLOps scenario quiz · PDF #92

Interview topic: What is Airflow?

A multi-step data workflow fails after writing an output. A retry risks duplicating that output, and downstream steps cannot tell whether it is complete.

Which design best supports safe workflow recovery?

A. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.
B. Store all state only in the worker’s memory.
C. Restart every step blindly and overwrite unrelated runs.
D. Infer completion solely from the existence of an empty output folder.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
