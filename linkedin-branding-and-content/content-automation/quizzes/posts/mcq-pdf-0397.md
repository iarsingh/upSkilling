---
date: 2029-10-31
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0397
---

Previous quiz answer — Terraform & IaC · PDF #396
Topic: Explain Terraform security.
Which structure most directly limits accidental cross-environment changes?

B. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #397

Interview topic: What is secret handling in Terraform?

A service credential is rotated in the secret store, but long-running clients continue using the previous value and begin failing.

Which rotation design best addresses this failure?

A. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.
B. Update the store and assume every client automatically reloads it.
C. Commit the replacement credential to source control for easier rollout.
D. Keep all historical credentials valid forever.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
