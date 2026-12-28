---
date: 2028-03-11
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0391
---

Previous quiz answer — Terraform & IaC · PDF #390
Topic: Explain policy as code in Terraform.
Which change makes the control enforceable?

C. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.

Why: Policy enforcement requires a decision that affects resource admission or promotion. Roll out rules carefully, verify allowed and denied paths, and make exceptions accountable, scoped and time-bounded.

Practical takeaway: Test the actual deployment failure path; the presence of a policy file does not establish enforcement.

Today's Terraform & IaC scenario quiz · PDF #391

Interview topic: What is Sentinel?

A required security policy only prints warnings, so a noncompliant resource is still promoted to production.

Which change makes the control enforceable?

A. Let an application silently grant itself the required exception.
B. Change the warning color without changing deployment behavior.
C. Apply the rule only after the next incident.
D. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
