---
date: 2028-03-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0409
---

Previous quiz answer — Terraform & IaC · PDF #408
Topic: Explain drift remediation.
What should happen before apply?

C. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.

Why: A plan describes proposed changes under current configuration and state; reviewers must understand destructive actions. Provider behavior, identity changes and lifecycle settings can trigger replacement. Verify backups and avoid assuming every change is reversible.

Practical takeaway: Review the exact plan artifact and ensure the approved inputs are the ones applied.

Today's Terraform & IaC scenario quiz · PDF #409

Interview topic: What is immutable infrastructure?

An infrastructure module passes syntax validation, but its configured permissions and network routes do not support the actual service workflow.

Which validation adds evidence beyond syntax checks?

A. Mock every external interaction and claim the real permissions are verified.
B. Apply directly to every environment to discover failures faster.
C. Treat valid syntax as proof that production behavior is correct.
D. Test the expected allowed and denied behavior in a controlled environment and review the proposed changes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
