---
date: 2029-10-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0988
---

Previous quiz answer — SRE & Engineering Judgement · PDF #987
Topic: Explain SRE best practices.
Which incident response is strongest?

A. Assign incident roles, assess impact, coordinate a safe mitigation, and preserve a timeline for follow-up learning.

Why: Restore service with controlled actions while preserving enough evidence to investigate. Incident leadership coordinates technical work and communication. A later blameless review should identify contributing conditions and track concrete improvements.

Practical takeaway: State the customer impact, current mitigation, decision owner and next update time.

Today's SRE & Engineering Judgement scenario quiz · PDF #988

Interview topic: Describe scaling Kubernetes clusters.

A single tenant dominates one data partition while other partitions remain lightly loaded. Adding nodes does not remove the hot spot.

What should the team evaluate before adding more capacity?

A. Assume total cluster capacity is the only meaningful bottleneck.
B. Change the partition key without evaluating ordering, joins or reads.
C. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.
D. Add a node without checking whether the hot key can move or split.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
