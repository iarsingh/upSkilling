---
date: 2029-01-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0710
---

Previous quiz answer — Linux, Networking & Security · PDF #709
Topic: What is least privilege?
Which access design best reduces this exposure?

D. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's Linux, Networking & Security scenario quiz · PDF #710

Interview topic: Explain zero trust.

A workload uses a shared administrator credential to read one service-specific resource. The credential can be reused outside the intended deployment context.

Which access design best reduces this exposure?

A. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.
B. Keep a permanent administrator key but hide its filename.
C. Treat successful authentication as permission for every resource.
D. Use a network address alone as proof of application identity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
