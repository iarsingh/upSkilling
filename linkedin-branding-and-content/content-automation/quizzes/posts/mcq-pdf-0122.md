---
date: 2027-06-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0122
---

Previous quiz answer — Kubernetes · PDF #121
Topic: What is pod affinity?
Which explanation and adjustment are correct?

B. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.

Why: Taints repel pods unless tolerated. A toleration is permission, not a placement requirement. Node affinity or selectors constrain placement, and hardware resources must also be requested appropriately.

Practical takeaway: Check all scheduling constraints together, including resources, affinity, taints and topology.

Today's Kubernetes scenario quiz · PDF #122

Interview topic: Explain taints and tolerations.

A workload has a toleration for a GPU-node taint, but some replicas still run on general-purpose nodes.

Which explanation and adjustment are correct?

A. A toleration always forces pods onto the tainted nodes.
B. A PodDisruptionBudget selects the node hardware.
C. Removing all resource requests guarantees GPU placement.
D. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
