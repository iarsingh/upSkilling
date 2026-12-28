---
date: 2027-11-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0095
---

Previous quiz answer — MLOps · PDF #94
Topic: What is Dagster?
Which design best supports safe workflow recovery?

B. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.

Why: Orchestration coordinates dependencies and retries, but safe side effects still require deliberate design. Cache keys must reflect relevant code, data and configuration; a cached result is valid only under those inputs.

Practical takeaway: Test a crash after output creation but before the orchestrator records success.

Today's MLOps scenario quiz · PDF #95

Interview topic: Explain model retraining triggers.

A training team compares configurations, but changes dataset splits between runs and selects the winner using repeated access to the final test set.

Which practice makes the comparison more trustworthy?

A. Compare runs without recording their data splits.
B. Choose whichever run used the most accelerator time.
C. Keep evaluation protocols and dataset versions fixed, tune on validation data, and reserve an untouched final test set.
D. Tune repeatedly against the test set until the score is highest.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
