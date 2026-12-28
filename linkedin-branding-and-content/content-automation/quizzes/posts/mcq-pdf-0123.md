---
date: 2028-01-30
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0123
---

Previous quiz answer — Kubernetes · PDF #122
Topic: Explain taints and tolerations.
Which explanation and adjustment are correct?

D. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.

Why: Taints repel pods unless tolerated. A toleration is permission, not a placement requirement. Node affinity or selectors constrain placement, and hardware resources must also be requested appropriately.

Practical takeaway: Check all scheduling constraints together, including resources, affinity, taints and topology.

Today's Kubernetes scenario quiz · PDF #123

Interview topic: What are namespaces?

A pod needs to read one configuration resource in its namespace, but its service account currently has cluster-wide administrative permissions.

Which adjustment best reduces unnecessary access?

A. Use a dedicated identity and a narrowly scoped role and binding for the required resource operations.
B. Use the same administrative identity for every workload.
C. Keep cluster-admin because the pod is in its own namespace.
D. Encode the service account token in Base64 and retain all permissions.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
