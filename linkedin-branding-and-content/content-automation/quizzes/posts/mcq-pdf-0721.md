---
date: 2031-11-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0721
---

Previous quiz answer — Linux, Networking & Security · PDF #720
Topic: Explain ABAC.
Which access design best reduces this exposure?

A. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's Linux, Networking & Security scenario quiz · PDF #721

Interview topic: What is network segmentation?

A private workload has no public IP but needs approved outbound access and controlled connectivity to internal services.

Which network design is most defensible?

A. Assume private IP addresses alone enforce every access restriction.
B. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.
C. Allow unrestricted inbound traffic to repair any outbound problem.
D. Treat NAT as a complete application authorization mechanism.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
