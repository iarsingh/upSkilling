---
date: 2028-05-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0447
---

Previous quiz answer — Terraform & IaC · PDF #446
Topic: Explain infrastructure compliance.
Which change makes the control enforceable?

C. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.

Why: Policy enforcement requires a decision that affects resource admission or promotion. Roll out rules carefully, verify allowed and denied paths, and make exceptions accountable, scoped and time-bounded.

Practical takeaway: Test the actual deployment failure path; the presence of a policy file does not establish enforcement.

Today's Terraform & IaC scenario quiz · PDF #447

Interview topic: What are common Terraform failures?

A shared infrastructure codebase uses one state and broad credentials for unrelated development and production environments.

Which structure most directly limits accidental cross-environment changes?

A. Assume a workspace name alone is a complete access-control boundary.
B. Duplicate every module without versioning or review.
C. Use explicit environment boundaries for state and permissions, reusable modules, and reviewed plans per environment.
D. Use one administrator identity and one unreviewed apply for all environments.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
