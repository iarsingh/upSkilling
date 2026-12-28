---
date: 2028-09-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0567
---

Previous quiz answer — GCP & Cloud · PDF #566
Topic: Explain Identity-Aware Proxy.
Which access design best reduces this exposure?

A. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's GCP & Cloud scenario quiz · PDF #567

Interview topic: What is Cloud CDN?

A public API has healthy backend instances but receives abusive traffic that consumes application capacity and affects legitimate users.

Which layered response best protects the service?

A. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.
B. Scale backend instances indefinitely without limiting abusive demand.
C. Assume a load balancer automatically provides application-level authorization.
D. Cache every authenticated write response publicly.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
