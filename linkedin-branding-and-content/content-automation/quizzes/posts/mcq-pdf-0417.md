---
date: 2029-12-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0417
---

Previous quiz answer — Terraform & IaC · PDF #416
Topic: Explain Kitchen Terraform.
Which structure most directly limits accidental cross-environment changes?

C. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Terraform & IaC scenario quiz · PDF #417

Interview topic: What is tfsec?

A critical issue is reported in a transitive dependency, but teams cannot identify which deployed artifacts contain it.

Which evidence most directly supports impact triage?

A. Use only the count of build steps to infer dependency safety.
B. Assume a successful signature verification proves there are no vulnerabilities.
C. Treat the absence of a failed unit test as a complete vulnerability assessment.
D. Link a component inventory and scan findings to deployed artifact identities, then assess affected versions and exposure.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
