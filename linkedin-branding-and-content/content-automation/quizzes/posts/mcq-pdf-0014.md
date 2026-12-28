---
date: 2027-02-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0014
---

Previous quiz answer — MLOps · PDF #13
Topic: Explain ML reproducibility.
Which change most directly makes the release reproducible and traceable?

A. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #14

Interview topic: What is feature engineering?

Training uses a corrected daily aggregate, while online inference uses a differently implemented real-time calculation. Offline quality looks strong but production quality is weak.

Which change most directly addresses this risk?

A. Use future observations in training features to improve validation scores.
B. Compare only column names and ignore transformation logic.
C. Increase model size without inspecting the features.
D. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
