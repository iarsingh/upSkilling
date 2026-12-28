---
date: 2032-12-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0881
---

Previous quiz answer — SRE & Engineering Judgement · PDF #880
Topic: Describe a migration project.
Which plan better controls migration risk?

A. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.

Why: Migrations change more than hosting. Validate data, networking, identity, dependencies and operations. Some state changes cannot be simply rolled back; plan forward recovery and reconciliation where needed.

Practical takeaway: Define a measurable stop condition and rehearse a representative cutover before production.

Today's SRE & Engineering Judgement scenario quiz · PDF #881

Interview topic: Explain a multi-cloud challenge.

A private workload has no public IP but needs approved outbound access and controlled connectivity to internal services.

Which network design is most defensible?

A. Assume private IP addresses alone enforce every access restriction.
B. Treat NAT as a complete application authorization mechanism.
C. Allow unrestricted inbound traffic to repair any outbound problem.
D. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
