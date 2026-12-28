---
date: 2028-12-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0681
---

Previous quiz answer — Linux, Networking & Security · PDF #680
Topic: Explain OAuth2.
Which access design best reduces this exposure?

C. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's Linux, Networking & Security scenario quiz · PDF #681

Interview topic: What is OpenID Connect?

A workload uses a shared administrator credential to read one service-specific resource. The credential can be reused outside the intended deployment context.

Which access design best reduces this exposure?

A. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.
B. Treat successful authentication as permission for every resource.
C. Use a network address alone as proof of application identity.
D. Keep a permanent administrator key but hide its filename.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
