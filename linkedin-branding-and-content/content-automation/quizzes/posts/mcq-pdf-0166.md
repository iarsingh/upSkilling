---
date: 2028-05-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0166
---

Previous quiz answer — Kubernetes · PDF #165
Topic: What is eviction?
Which combination best supports that goal?

A. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.

Why: PDBs constrain supported voluntary evictions; they do not prevent involuntary failures. Resource requests affect scheduling, limits constrain usage, and available replacement capacity matters during a drain.

Practical takeaway: Run a controlled drain and verify replacement pods become ready without violating the service objective.

Today's Kubernetes scenario quiz · PDF #166

Interview topic: Explain node selectors.

A workload has a toleration for a GPU-node taint, but some replicas still run on general-purpose nodes.

Which explanation and adjustment are correct?

A. Removing all resource requests guarantees GPU placement.
B. A toleration always forces pods onto the tainted nodes.
C. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.
D. A PodDisruptionBudget selects the node hardware.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
