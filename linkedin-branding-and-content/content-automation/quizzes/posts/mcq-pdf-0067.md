---
date: 2027-09-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0067
---

Previous quiz answer — MLOps · PDF #66
Topic: Explain ML experimentation.
Which change most directly makes the release reproducible and traceable?

C. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #67

Interview topic: What is a champion-challenger model?

A product team wants to estimate whether a candidate model improves a user outcome compared with the current model.

Which experiment design is most defensible?

A. Let operators route only easy cases to the candidate.
B. Declare a winner after the first positive observation.
C. Compare this week’s users with an unrelated historical cohort without checking confounders.
D. Assign eligible units to controlled groups, define metrics and guardrails in advance, and analyse the resulting outcomes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
