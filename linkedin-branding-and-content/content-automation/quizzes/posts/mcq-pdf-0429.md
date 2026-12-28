---
date: 2028-04-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0429
---

Previous quiz answer — Terraform & IaC · PDF #428
Topic: Explain Terraform performance optimization.
Which validation must accompany a compression experiment?

A. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.

Why: Quantization reduces numerical precision, while pruning removes selected weights or structure. Speedups depend on runtime and hardware support; both may affect prediction quality. Artifact size alone is insufficient evidence.

Practical takeaway: Keep a baseline model and compare per-segment quality before promoting a compressed version.

Today's Terraform & IaC scenario quiz · PDF #429

Interview topic: What is drift in cloud resources?

A planned infrastructure change unexpectedly replaces a stateful database that should have been preserved.

What should happen before apply?

A. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.
B. Ignore replacement actions if resource names look familiar.
C. Run destroy first to make the plan simpler.
D. Apply immediately because a plan is equivalent to approval.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
