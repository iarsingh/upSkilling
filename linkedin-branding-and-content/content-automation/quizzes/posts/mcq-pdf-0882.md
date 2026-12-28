---
date: 2029-07-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0882
---

Previous quiz answer — SRE & Engineering Judgement · PDF #881
Topic: Explain a multi-cloud challenge.
Which network design is most defensible?

D. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.

Why: Private addressing, NAT, routing, DNS, firewalls and identity address different concerns. A private workload still needs a working and governed path to required dependencies. Avoid treating one network setting as a complete security architecture.

Practical takeaway: Test approved and denied paths from the actual workload environment, not only from an engineer’s laptop.

Today's SRE & Engineering Judgement scenario quiz · PDF #882

Interview topic: Describe a difficult stakeholder conversation.

A sponsor asks for a delivery date that conflicts with unresolved reliability risks. The engineering team has not explained the tradeoff or offered a smaller scope.

Which response best supports a responsible decision?

A. Reject the request without exploring the actual business need.
B. Use a large estimate without explaining assumptions or options.
C. Present evidence, a bounded scope option, explicit risks and an accountable decision owner, then document the agreed plan.
D. Promise the full scope and keep the risk hidden.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
