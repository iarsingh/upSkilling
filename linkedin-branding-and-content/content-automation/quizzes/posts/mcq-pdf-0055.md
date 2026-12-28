---
date: 2027-08-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0055
---

Previous quiz answer — MLOps · PDF #54
Topic: What is online learning?
Which practice makes the comparison more trustworthy?

A. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.

Why: Changing splits confounds comparisons, and repeated test-set tuning leaks evaluation information into selection. Record configurations and resource use; assess scalability separately from statistical validity.

Practical takeaway: Keep the training recipe, data split, evaluation protocol and accelerator configuration in the experiment record.

Today's MLOps scenario quiz · PDF #55

Interview topic: Explain retraining strategies.

A training team compares configurations, but changes dataset splits between runs and selects the winner using repeated access to the final test set.

Which practice makes the comparison more trustworthy?

A. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.
B. Compare runs without recording their data splits.
C. Choose whichever run used the most accelerator time.
D. Tune repeatedly against the test set until the score is highest.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
