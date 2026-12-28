---
date: 2031-06-11
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0649
---

Previous quiz answer — GCP & Cloud · PDF #648
Topic: Explain enterprise landing zone.
Which network design is most defensible?

A. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.

Why: Private addressing, NAT, routing, DNS, firewalls and identity address different concerns. A private workload still needs a working and governed path to required dependencies. Avoid treating one network setting as a complete security architecture.

Practical takeaway: Test approved and denied paths from the actual workload environment, not only from an engineer’s laptop.

Today's GCP & Cloud scenario quiz · PDF #649

Interview topic: What are common GCP interview scenarios?

A team is preparing a production platform. It has working deployment scripts but no agreed identity boundary, release evidence or recovery objective.

Which foundation should be established before broad rollout?

A. Define scoped identity, trusted release artifacts, observable service objectives and a tested recovery path for the target workload.
B. Use a shared administrator account and rely on manual memory for recovery.
C. Choose more tools without identifying owners or service requirements.
D. Call the design production-ready solely because one deployment succeeded.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
