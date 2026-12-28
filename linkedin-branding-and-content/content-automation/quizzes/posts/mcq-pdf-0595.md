---
date: 2031-02-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0595
---

Previous quiz answer — GCP & Cloud · PDF #594
Topic: Explain hybrid cloud with GCP.
Which network design is most defensible?

D. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.

Why: Private addressing, NAT, routing, DNS, firewalls and identity address different concerns. A private workload still needs a working and governed path to required dependencies. Avoid treating one network setting as a complete security architecture.

Practical takeaway: Test approved and denied paths from the actual workload environment, not only from an engineer’s laptop.

Today's GCP & Cloud scenario quiz · PDF #595

Interview topic: What is multi-cloud architecture?

A private workload has no public IP but needs approved outbound access and controlled connectivity to internal services.

Which network design is most defensible?

A. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.
B. Allow unrestricted inbound traffic to repair any outbound problem.
C. Assume private IP addresses alone enforce every access restriction.
D. Treat NAT as a complete application authorization mechanism.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
