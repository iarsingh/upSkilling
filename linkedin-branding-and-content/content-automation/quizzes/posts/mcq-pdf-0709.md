---
date: 2029-01-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0709
---

Previous quiz answer — Linux, Networking & Security · PDF #708
Topic: Explain IAM principles.
Which access design best reduces this exposure?

D. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's Linux, Networking & Security scenario quiz · PDF #709

Interview topic: What is least privilege?

A workload uses a shared administrator credential to read one service-specific resource. The credential can be reused outside the intended deployment context.

Which access design best reduces this exposure?

A. Keep a permanent administrator key but hide its filename.
B. Treat successful authentication as permission for every resource.
C. Use a network address alone as proof of application identity.
D. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
