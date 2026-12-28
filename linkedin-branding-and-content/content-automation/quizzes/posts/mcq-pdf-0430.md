---
date: 2030-01-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0430
---

Previous quiz answer — Terraform & IaC · PDF #429
Topic: What is drift in cloud resources?
What should happen before apply?

A. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.

Why: A plan describes proposed changes under current configuration and state; reviewers must understand destructive actions. Provider behavior, identity changes and lifecycle settings can trigger replacement. Verify backups and avoid assuming every change is reversible.

Practical takeaway: Review the exact plan artifact and ensure the approved inputs are the ones applied.

Today's Terraform & IaC scenario quiz · PDF #430

Interview topic: Explain cost optimization with Terraform.

A team wants to shrink a model for constrained inference hardware without making unacceptable prediction errors.

Which validation must accompany a compression experiment?

A. Assume smaller files always produce lower end-to-end latency.
B. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.
C. Check only that the compressed artifact loads.
D. Remove all difficult examples from the benchmark.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
