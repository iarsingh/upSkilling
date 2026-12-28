---
date: 2027-06-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0121
---

Previous quiz answer — Kubernetes · PDF #120
Topic: Explain node affinity.
Which explanation and adjustment are correct?

A. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.

Why: Taints repel pods unless tolerated. A toleration is permission, not a placement requirement. Node affinity or selectors constrain placement, and hardware resources must also be requested appropriately.

Practical takeaway: Check all scheduling constraints together, including resources, affinity, taints and topology.

Today's Kubernetes scenario quiz · PDF #121

Interview topic: What is pod affinity?

A workload has a toleration for a GPU-node taint, but some replicas still run on general-purpose nodes.

Which explanation and adjustment are correct?

A. Removing all resource requests guarantees GPU placement.
B. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.
C. A toleration always forces pods onto the tainted nodes.
D. A PodDisruptionBudget selects the node hardware.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
