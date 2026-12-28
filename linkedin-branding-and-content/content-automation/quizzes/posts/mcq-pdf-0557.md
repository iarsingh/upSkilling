---
date: 2030-11-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0557
---

Previous quiz answer — GCP & Cloud · PDF #556
Topic: Explain VPC in GCP.
Which network design is most defensible?

A. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.

Why: Private addressing, NAT, routing, DNS, firewalls and identity address different concerns. A private workload still needs a working and governed path to required dependencies. Avoid treating one network setting as a complete security architecture.

Practical takeaway: Test approved and denied paths from the actual workload environment, not only from an engineer’s laptop.

Today's GCP & Cloud scenario quiz · PDF #557

Interview topic: What is Shared VPC?

A private workload has no public IP but needs approved outbound access and controlled connectivity to internal services.

Which network design is most defensible?

A. Assume private IP addresses alone enforce every access restriction.
B. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.
C. Allow unrestricted inbound traffic to repair any outbound problem.
D. Treat NAT as a complete application authorization mechanism.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
