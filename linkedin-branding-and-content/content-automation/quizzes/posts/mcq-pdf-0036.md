---
date: 2027-07-11
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0036
---

Previous quiz answer — MLOps · PDF #35
Topic: What is Kubeflow?
Which design best supports safe workflow recovery?

D. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.

Why: Orchestration coordinates dependencies and retries, but safe side effects still require deliberate design. Cache keys must reflect relevant code, data and configuration; a cached result is valid only under those inputs.

Practical takeaway: Test a crash after output creation but before the orchestrator records success.

Today's MLOps scenario quiz · PDF #36

Interview topic: Explain Kubeflow Pipelines.

A multi-step data workflow fails after writing an output. A retry risks duplicating that output, and downstream steps cannot tell whether it is complete.

Which design best supports safe workflow recovery?

A. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.
B. Infer completion solely from the existence of an empty output folder.
C. Store all state only in the worker’s memory.
D. Restart every step blindly and overwrite unrelated runs.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
