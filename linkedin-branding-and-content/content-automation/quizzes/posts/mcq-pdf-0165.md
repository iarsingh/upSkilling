---
date: 2028-05-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0165
---

Previous quiz answer — Kubernetes · PDF #164
Topic: Explain QoS classes.
Which combination best supports that goal?

C. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.

Why: PDBs constrain supported voluntary evictions; they do not prevent involuntary failures. Resource requests affect scheduling, limits constrain usage, and available replacement capacity matters during a drain.

Practical takeaway: Run a controlled drain and verify replacement pods become ready without violating the service objective.

Today's Kubernetes scenario quiz · PDF #165

Interview topic: What is eviction?

A three-replica service must keep at least two ready replicas during a planned node drain.

Which combination best supports that goal?

A. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.
B. Assume container memory limits reserve physical memory on every node.
C. Use a PDB as a guarantee against every node or zone failure.
D. Place all replicas on one node and set minAvailable to three before draining it.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
