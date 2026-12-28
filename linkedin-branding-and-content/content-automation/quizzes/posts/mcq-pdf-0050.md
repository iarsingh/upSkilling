---
date: 2027-08-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0050
---

Previous quiz answer — MLOps · PDF #49
Topic: What is hyperparameter tuning?
Which practice makes the comparison more trustworthy?

C. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.

Why: Changing splits confounds comparisons, and repeated test-set tuning leaks evaluation information into selection. Record configurations and resource use; assess scalability separately from statistical validity.

Practical takeaway: Keep the training recipe, data split, evaluation protocol and accelerator configuration in the experiment record.

Today's MLOps scenario quiz · PDF #50

Interview topic: What is AutoML?

A training team compares configurations, but changes dataset splits between runs and selects the winner using repeated access to the final test set.

Which practice makes the comparison more trustworthy?

A. Tune repeatedly against the test set until the score is highest.
B. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.
C. Compare runs without recording their data splits.
D. Choose whichever run used the most accelerator time.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
