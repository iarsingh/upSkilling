---
date: 2027-10-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0072
---

Previous quiz answer — MLOps · PDF #71
Topic: Explain model packaging.
Which change most directly makes the release reproducible and traceable?

A. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's MLOps scenario quiz · PDF #72

Interview topic: What is inference optimization?

A team wants to shrink a model for constrained inference hardware without making unacceptable prediction errors.

Which validation must accompany a compression experiment?

A. Remove all difficult examples from the benchmark.
B. Check only that the compressed artifact loads.
C. Assume smaller files always produce lower end-to-end latency.
D. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
