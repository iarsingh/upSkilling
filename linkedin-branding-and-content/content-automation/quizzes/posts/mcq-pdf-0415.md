---
date: 2029-12-12
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0415
---

Previous quiz answer — Terraform & IaC · PDF #414
Topic: Explain module publishing.
Which structure most directly limits accidental cross-environment changes?

D. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #415

Interview topic: What is infrastructure testing?

An infrastructure module passes syntax validation, but its configured permissions and network routes do not support the actual service workflow.

Which validation adds evidence beyond syntax checks?

A. Treat valid syntax as proof that production behavior is correct.
B. Mock every external interaction and claim the real permissions are verified.
C. Test the expected allowed and denied behavior in a controlled environment and review the proposed changes.
D. Apply directly to every environment to discover failures faster.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
