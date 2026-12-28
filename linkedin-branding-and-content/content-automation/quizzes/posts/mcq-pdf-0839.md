---
date: 2029-06-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0839
---

Previous quiz answer — System Design · PDF #838
Topic: Explain ML platform design.
Which change most directly makes the release reproducible and traceable?

D. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's System Design scenario quiz · PDF #839

Interview topic: What is feature store architecture?

Training uses a corrected daily aggregate, while online inference uses a differently implemented real-time calculation. Offline quality looks strong but production quality is weak.

Which change most directly addresses this risk?

A. Use future observations in training features to improve validation scores.
B. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.
C. Compare only column names and ignore transformation logic.
D. Increase model size without inspecting the features.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
