---
date: 2027-07-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0164
---

Previous quiz answer — Kubernetes · PDF #163
Topic: What are resource limits?
Which combination best supports that goal?

B. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.

Why: PDBs constrain supported voluntary evictions; they do not prevent involuntary failures. Resource requests affect scheduling, limits constrain usage, and available replacement capacity matters during a drain.

Practical takeaway: Run a controlled drain and verify replacement pods become ready without violating the service objective.

Today's Kubernetes scenario quiz · PDF #164

Interview topic: Explain QoS classes.

A three-replica service must keep at least two ready replicas during a planned node drain.

Which combination best supports that goal?

A. Use a PDB as a guarantee against every node or zone failure.
B. Place all replicas on one node and set minAvailable to three before draining it.
C. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.
D. Assume container memory limits reserve physical memory on every node.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
