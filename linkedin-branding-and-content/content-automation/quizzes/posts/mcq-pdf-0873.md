---
date: 2029-07-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0873
---

Previous quiz answer — SRE & Engineering Judgement · PDF #872
Topic: Describe a Terraform state issue.
Which practice most directly protects state coordination?

B. Use a secured remote backend with supported locking and serialize operations for the same state.

Why: State maps configuration addresses to managed objects and can contain sensitive values. Locking coordinates writers when supported; it does not replace backend access control, encryption, versioning and recovery procedures.

Practical takeaway: Before clearing a stale lock, establish that no live writer remains and preserve recoverable state history.

Today's SRE & Engineering Judgement scenario quiz · PDF #873

Interview topic: Explain a Kubernetes upgrade challenge.

A three-replica service must keep at least two ready replicas during a planned node drain.

Which combination best supports that goal?

A. Use a PDB as a guarantee against every node or zone failure.
B. Assume container memory limits reserve physical memory on every node.
C. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.
D. Place all replicas on one node and set minAvailable to three before draining it.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
