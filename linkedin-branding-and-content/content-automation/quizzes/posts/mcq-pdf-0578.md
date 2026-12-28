---
date: 2030-12-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0578
---

Previous quiz answer — GCP & Cloud · PDF #577
Topic: What is Anthos?
What should drive the runtime decision?

A. Compare workload requirements, operational ownership, scaling behavior and isolation constraints before choosing a managed runtime or cluster.

Why: A container format does not determine the required hosting platform. Managed services trade infrastructure responsibility against platform constraints. Establish workload fit, resource limits, connectivity and operational requirements before adopting a runtime.

Practical takeaway: Test a representative workload on the candidate runtime, including startup, networking and failure behavior.

Today's GCP & Cloud scenario quiz · PDF #578

Interview topic: Explain Config Connector.

A platform team wants to reject new workloads that violate a required policy before those objects are admitted.

Which design enforces that requirement at the Kubernetes API boundary?

A. Use a mutating step and assume every resulting object is valid without validation.
B. Run a weekly report and treat it as a synchronous deployment gate.
C. Use a validating admission policy or controller with clear rules, failure behavior and tested exceptions.
D. Rely only on a chart README that developers may not read.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
