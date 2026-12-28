---
date: 2027-07-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0035
---

Previous quiz answer — MLOps · PDF #34
Topic: Explain ML pipeline orchestration.
Which change most directly makes the release reproducible and traceable?

B. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #35

Interview topic: What is Kubeflow?

A multi-step data workflow fails after writing an output. A retry risks duplicating that output, and downstream steps cannot tell whether it is complete.

Which design best supports safe workflow recovery?

A. Restart every step blindly and overwrite unrelated runs.
B. Store all state only in the worker’s memory.
C. Infer completion solely from the existence of an empty output folder.
D. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
