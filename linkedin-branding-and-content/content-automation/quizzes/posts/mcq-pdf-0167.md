---
date: 2028-05-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0167
---

Previous quiz answer — Kubernetes · PDF #166
Topic: Explain node selectors.
Which explanation and adjustment are correct?

C. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.

Why: Taints repel pods unless tolerated. A toleration is permission, not a placement requirement. Node affinity or selectors constrain placement, and hardware resources must also be requested appropriately.

Practical takeaway: Check all scheduling constraints together, including resources, affinity, taints and topology.

Today's Kubernetes scenario quiz · PDF #167

Interview topic: What is cordon and drain?

A three-replica service must keep at least two ready replicas during a planned node drain.

Which combination best supports that goal?

A. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.
B. Place all replicas on one node and set minAvailable to three before draining it.
C. Assume container memory limits reserve physical memory on every node.
D. Use a PDB as a guarantee against every node or zone failure.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
