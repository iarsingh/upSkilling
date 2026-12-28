---
date: 2028-08-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0559
---

Previous quiz answer — GCP & Cloud · PDF #558
Topic: Explain VPC peering.
Which network design is most defensible?

B. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.

Why: Private addressing, NAT, routing, DNS, firewalls and identity address different concerns. A private workload still needs a working and governed path to required dependencies. Avoid treating one network setting as a complete security architecture.

Practical takeaway: Test approved and denied paths from the actual workload environment, not only from an engineer’s laptop.

Today's GCP & Cloud scenario quiz · PDF #559

Interview topic: What is Cloud NAT?

During a platform review, the team needs supported outbound address translation for private workloads without assigning each workload a public IP.

Which component or service most directly matches this requirement?

A. Cloud Router
B. Cloud Monitoring
C. Cloud Trace
D. Cloud NAT

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
