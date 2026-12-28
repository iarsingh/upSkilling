---
date: 2029-12-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0419
---

Previous quiz answer — Terraform & IaC · PDF #418
Topic: Explain Checkov.
Which evidence most directly supports impact triage?

D. Link a component inventory and scan findings to deployed artifact identities, then assess affected versions and exposure.

Why: Component inventories and scans help identify potentially affected artifacts. Provenance, vulnerability status and runtime exploitability are different questions. Prioritize findings using version, reachability, permissions and business context.

Practical takeaway: Trace a deployed digest to its dependency inventory and document the remediation or reviewed exception.

Today's Terraform & IaC scenario quiz · PDF #419

Interview topic: What is IaC scanning?

A critical issue is reported in a transitive dependency, but teams cannot identify which deployed artifacts contain it.

Which evidence most directly supports impact triage?

A. Link a component inventory and scan findings to deployed artifact identities, then assess affected versions and exposure.
B. Use only the count of build steps to infer dependency safety.
C. Assume a successful signature verification proves there are no vulnerabilities.
D. Treat the absence of a failed unit test as a complete vulnerability assessment.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
