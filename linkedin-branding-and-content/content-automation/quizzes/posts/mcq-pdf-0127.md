---
date: 2027-06-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0127
---

Previous quiz answer — Kubernetes · PDF #126
Topic: Explain service accounts.
Which access design best reduces this exposure?

B. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's Kubernetes scenario quiz · PDF #127

Interview topic: What is RBAC?

A pod needs to read one configuration resource in its namespace, but its service account currently has cluster-wide administrative permissions.

Which adjustment best reduces unnecessary access?

A. Encode the service account token in Base64 and retain all permissions.
B. Use the same administrative identity for every workload.
C. Use a dedicated identity and a narrowly scoped role and binding for the required resource operations.
D. Keep cluster-admin because the pod is in its own namespace.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
