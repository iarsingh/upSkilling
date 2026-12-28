---
date: 2027-04-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0062
---

Previous quiz answer — MLOps · PDF #61
Topic: Explain training-serving skew.
Which practice makes the comparison more trustworthy?

B. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.

Why: Changing splits confounds comparisons, and repeated test-set tuning leaks evaluation information into selection. Record configurations and resource use; assess scalability separately from statistical validity.

Practical takeaway: Keep the training recipe, data split, evaluation protocol and accelerator configuration in the experiment record.

Today's MLOps scenario quiz · PDF #62

Interview topic: What is model serialization?

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
B. Keep only the final evaluation score in a dashboard.
C. Store the training script without recording inputs or dependencies.
D. Record the model name but overwrite its artifact on each release.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
