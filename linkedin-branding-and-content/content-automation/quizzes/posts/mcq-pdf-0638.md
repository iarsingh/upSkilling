---
date: 2031-05-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0638
---

Previous quiz answer — GCP & Cloud · PDF #637
Topic: What is private GKE cluster?
Which network design is most defensible?

B. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.

Why: Private addressing, NAT, routing, DNS, firewalls and identity address different concerns. A private workload still needs a working and governed path to required dependencies. Avoid treating one network setting as a complete security architecture.

Practical takeaway: Test approved and denied paths from the actual workload environment, not only from an engineer’s laptop.

Today's GCP & Cloud scenario quiz · PDF #638

Interview topic: Explain Workload Identity Federation.

A workload uses a shared administrator credential to read one service-specific resource. The credential can be reused outside the intended deployment context.

Which access design best reduces this exposure?

A. Use a network address alone as proof of application identity.
B. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.
C. Treat successful authentication as permission for every resource.
D. Keep a permanent administrator key but hide its filename.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
