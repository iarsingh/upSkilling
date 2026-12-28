---
date: 2027-09-08
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0061
---

Previous quiz answer — MLOps · PDF #60
Topic: What is ML debt?
Which change most directly makes the release reproducible and traceable?

A. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #61

Interview topic: Explain training-serving skew.

A training team compares configurations, but changes dataset splits between runs and selects the winner using repeated access to the final test set.

Which practice makes the comparison more trustworthy?

A. Choose whichever run used the most accelerator time.
B. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.
C. Compare runs without recording their data splits.
D. Tune repeatedly against the test set until the score is highest.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
