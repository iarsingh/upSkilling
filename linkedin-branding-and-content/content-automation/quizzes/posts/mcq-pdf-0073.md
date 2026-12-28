---
date: 2027-04-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0073
---

Previous quiz answer — MLOps · PDF #72
Topic: What is inference optimization?
Which validation must accompany a compression experiment?

D. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.

Why: Quantization reduces numerical precision, while pruning removes selected weights or structure. Speedups depend on runtime and hardware support; both may affect prediction quality. Artifact size alone is insufficient evidence.

Practical takeaway: Keep a baseline model and compare per-segment quality before promoting a compressed version.

Today's MLOps scenario quiz · PDF #73

Interview topic: Explain quantization.

A team wants to shrink a model for constrained inference hardware without making unacceptable prediction errors.

Which validation must accompany a compression experiment?

A. Remove all difficult examples from the benchmark.
B. Check only that the compressed artifact loads.
C. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.
D. Assume smaller files always produce lower end-to-end latency.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
