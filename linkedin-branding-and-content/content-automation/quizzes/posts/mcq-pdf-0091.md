---
date: 2027-11-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0091
---

Previous quiz answer — MLOps · PDF #90
Topic: What is pipeline caching?
Which improvement most directly increases useful release confidence?

A. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's MLOps scenario quiz · PDF #91

Interview topic: Explain DAG-based workflows.

A multi-step data workflow fails after writing an output. A retry risks duplicating that output, and downstream steps cannot tell whether it is complete.

Which design best supports safe workflow recovery?

A. Store all state only in the worker’s memory.
B. Infer completion solely from the existence of an empty output folder.
C. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.
D. Restart every step blindly and overwrite unrelated runs.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
