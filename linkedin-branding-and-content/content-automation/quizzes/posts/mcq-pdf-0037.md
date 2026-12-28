---
date: 2027-03-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0037
---

Previous quiz answer — MLOps · PDF #36
Topic: Explain Kubeflow Pipelines.
Which design best supports safe workflow recovery?

A. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.

Why: Orchestration coordinates dependencies and retries, but safe side effects still require deliberate design. Cache keys must reflect relevant code, data and configuration; a cached result is valid only under those inputs.

Practical takeaway: Test a crash after output creation but before the orchestrator records success.

Today's MLOps scenario quiz · PDF #37

Interview topic: What is MLflow?

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Keep only the final evaluation score in a dashboard.
B. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
C. Store the training script without recording inputs or dependencies.
D. Record the model name but overwrite its artifact on each release.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
