---
date: 2027-04-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0064
---

Previous quiz answer — MLOps · PDF #63
Topic: Difference between Pickle and ONNX?
Which change most directly makes the release reproducible and traceable?

B. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #64

Interview topic: Explain feature pipelines.

Training uses a corrected daily aggregate, while online inference uses a differently implemented real-time calculation. Offline quality looks strong but production quality is weak.

Which change most directly addresses this risk?

A. Use future observations in training features to improve validation scores.
B. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.
C. Increase model size without inspecting the features.
D. Compare only column names and ignore transformation logic.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
