---
date: 2027-06-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0126
---

Previous quiz answer — Kubernetes · PDF #125
Topic: What are Secrets?
Which component or service most directly matches this requirement?

C. Secret

Why: Secret fits this requirement because its role is a Kubernetes API object for data such as credentials that needs carefully controlled access. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: Encoding is not an encryption guarantee; verify access restrictions and storage protection.

Today's Kubernetes scenario quiz · PDF #126

Interview topic: Explain service accounts.

A workload uses a shared administrator credential to read one service-specific resource. The credential can be reused outside the intended deployment context.

Which access design best reduces this exposure?

A. Treat successful authentication as permission for every resource.
B. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.
C. Use a network address alone as proof of application identity.
D. Keep a permanent administrator key but hide its filename.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
