---
date: 2027-11-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0089
---

Previous quiz answer — MLOps · PDF #88
Topic: What is feature freshness?
Which change most directly addresses this risk?

D. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Why: Training-serving skew can come from different transformations, time windows or data availability. A shared definition helps, but teams must also test point-in-time correctness, schema contracts and freshness.

Practical takeaway: Replay representative requests and compare the exact feature values used during training and serving.

Today's MLOps scenario quiz · PDF #89

Interview topic: Explain batch scoring pipelines.

A multi-step data workflow fails after writing an output. A retry risks duplicating that output, and downstream steps cannot tell whether it is complete.

Which design best supports safe workflow recovery?

A. Infer completion solely from the existence of an empty output folder.
B. Restart every step blindly and overwrite unrelated runs.
C. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.
D. Store all state only in the worker’s memory.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
