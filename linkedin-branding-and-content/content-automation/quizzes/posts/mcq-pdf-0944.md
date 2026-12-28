---
date: 2029-09-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0944
---

Previous quiz answer — SRE & Engineering Judgement · PDF #943
Topic: Explain Kubernetes API server failure handling.
Which foundation should be established before broad rollout?

C. Define scoped identity, trusted release artifacts, observable service objectives and a tested recovery path for the target workload.

Why: Platform readiness requires a coherent operating model across access, delivery, observability and recovery. Tool selection should implement explicit requirements. Validate the real workload path and document the boundaries and owners.

Practical takeaway: Run one representative release and one bounded failure-recovery exercise before extending the platform.

Today's SRE & Engineering Judgement scenario quiz · PDF #944

Interview topic: Describe etcd corruption recovery.

A three-member consensus-backed control-plane datastore loses network connectivity to two members.

What is the safe expectation for new committed writes?

A. Adding application replicas restores datastore quorum.
B. One member may safely accept conflicting writes independently on every partition.
C. Deleting datastore files on the surviving member is the first diagnostic step.
D. A single remaining member cannot form a majority; restore quorum or follow a documented recovery process.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
