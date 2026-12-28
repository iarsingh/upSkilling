---
date: 2030-03-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0451
---

Previous quiz answer — Terraform & IaC · PDF #450
Topic: Design enterprise-grade Terraform architecture.
Which structure most directly limits accidental cross-environment changes?

D. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.

Why: Modules enable reuse, but isolation also requires state, credentials and operational boundaries. Workspaces separate state within a backend configuration; they do not automatically isolate accounts or permissions. Keep module and provider versions controlled.

Practical takeaway: Test that a development identity cannot read or modify production state and resources.

Today's Observability scenario quiz · PDF #451

Interview topic: What is observability?

A new dashboard shows infrastructure health, but no check verifies that a real customer workflow completes successfully.

Which addition most directly closes this visibility gap?

A. Measure only whether the dashboard URL loads.
B. Assume that healthy hosts imply correct application responses.
C. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.
D. Add more copies of the same CPU graph.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Observability #SRE #DevOps
