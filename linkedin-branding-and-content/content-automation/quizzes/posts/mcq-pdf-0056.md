---
date: 2027-04-11
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0056
---

Previous quiz answer — MLOps · PDF #55
Topic: Explain retraining strategies.
Which practice makes the comparison more trustworthy?

A. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.

Why: Changing splits confounds comparisons, and repeated test-set tuning leaks evaluation information into selection. Record configurations and resource use; assess scalability separately from statistical validity.

Practical takeaway: Keep the training recipe, data split, evaluation protocol and accelerator configuration in the experiment record.

Today's MLOps scenario quiz · PDF #56

Interview topic: What is active learning?

A labeling project uses inconsistent instructions. Reviewers disagree, but the team proposes using all labels as ground truth.

Which step most directly improves dataset trustworthiness?

A. Hide disagreement by retaining only the majority label without review.
B. Treat every reviewer click as equally reliable ground truth.
C. Clarify label definitions, measure disagreement and adjudicate representative cases with domain owners.
D. Use synthetic examples as proof of production performance.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
