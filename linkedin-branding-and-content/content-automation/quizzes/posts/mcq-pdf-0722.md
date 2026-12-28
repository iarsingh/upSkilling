---
date: 2031-11-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0722
---

Previous quiz answer — Linux, Networking & Security · PDF #721
Topic: What is network segmentation?
Which network design is most defensible?

B. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.

Why: Private addressing, NAT, routing, DNS, firewalls and identity address different concerns. A private workload still needs a working and governed path to required dependencies. Avoid treating one network setting as a complete security architecture.

Practical takeaway: Test approved and denied paths from the actual workload environment, not only from an engineer’s laptop.

Today's Linux, Networking & Security scenario quiz · PDF #722

Interview topic: Explain bastion hosts.

A service cannot read a configuration file. A teammate suggests making the entire directory world-writable.

Which fix best preserves a controlled permission boundary?

A. Check the service identity and directory traversal requirements, then grant only the needed read and traversal access.
B. Recursively set every file and directory to unrestricted permissions.
C. Run every application as an unrestricted administrator.
D. Assume file ownership is irrelevant to the service account.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
