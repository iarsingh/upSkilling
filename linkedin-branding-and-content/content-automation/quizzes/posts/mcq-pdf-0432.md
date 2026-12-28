---
date: 2028-04-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0432
---

Previous quiz answer — Terraform & IaC · PDF #431
Topic: What is tagging strategy?
What should the team do first?

B. Attribute costs to workloads, measure utilization and demand, then evaluate rightsizing, idle cleanup and purchasing options against reliability needs.

Why: Cost reduction starts with allocation and measurement. Commitments suit predictable demand; interruptible capacity requires interruption-tolerant work. Quotas and resource limits constrain growth and should be managed before peak events.

Practical takeaway: Report cost per useful business unit and validate that changes preserve service objectives.

Today's Terraform & IaC scenario quiz · PDF #432

Interview topic: Explain Terraform debugging.

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Use one administrator identity and one unreviewed apply for all environments.
B. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.
C. Duplicate every module without versioning or review.
D. Assume a workspace name alone is a complete access-control boundary.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
