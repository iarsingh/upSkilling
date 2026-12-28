---
date: 2032-11-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0869
---

Previous quiz answer — SRE & Engineering Judgement · PDF #868
Topic: Describe a networking issue you solved.
Which diagnostic sequence best narrows the failing layer?

C. Check the destination and port, listening socket, route and policy along the actual client-to-service path.

Why: Name resolution, routing, transport reachability and application responses are separate layers. Firewalls may treat protocols differently, and return paths matter. Collect evidence from the affected source and destination.

Practical takeaway: Use a minimal port-level test and inspect policy or packet evidence before making broad network changes.

Today's SRE & Engineering Judgement scenario quiz · PDF #869

Interview topic: Explain a scaling problem you fixed.

A single tenant dominates one data partition while other partitions remain lightly loaded. Adding nodes does not remove the hot spot.

What should the team evaluate before adding more capacity?

A. Assume total cluster capacity is the only meaningful bottleneck.
B. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.
C. Add a node without checking whether the hot key can move or split.
D. Change the partition key without evaluating ordering, joins or reads.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
