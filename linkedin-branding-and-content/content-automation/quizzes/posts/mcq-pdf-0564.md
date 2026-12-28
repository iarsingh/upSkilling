---
date: 2030-11-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0564
---

Previous quiz answer — GCP & Cloud · PDF #563
Topic: What is Workload Identity?
Which access design best reduces this exposure?

A. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's GCP & Cloud scenario quiz · PDF #564

Interview topic: Explain organization policies.

A required security policy only prints warnings, so a noncompliant resource is still promoted to production.

Which change makes the control enforceable?

A. Change the warning color without changing deployment behavior.
B. Apply the rule only after the next incident.
C. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.
D. Let an application silently grant itself the required exception.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
