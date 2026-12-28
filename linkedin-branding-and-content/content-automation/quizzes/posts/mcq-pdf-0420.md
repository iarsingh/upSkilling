---
date: 2028-04-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0420
---

Previous quiz answer — Terraform & IaC · PDF #419
Topic: What is IaC scanning?
Which evidence most directly supports impact triage?

A. Link a component inventory and scan findings to deployed artifact identities, then assess affected versions and exposure.

Why: Component inventories and scans help identify potentially affected artifacts. Provenance, vulnerability status and runtime exploitability are different questions. Prioritize findings using version, reachability, permissions and business context.

Practical takeaway: Trace a deployed digest to its dependency inventory and document the remediation or reviewed exception.

Today's Terraform & IaC scenario quiz · PDF #420

Interview topic: Explain policy enforcement.

A required security policy only prints warnings, so a noncompliant resource is still promoted to production.

Which change makes the control enforceable?

A. Apply the rule only after the next incident.
B. Change the warning color without changing deployment behavior.
C. Let an application silently grant itself the required exception.
D. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
