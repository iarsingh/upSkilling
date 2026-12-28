---
date: 2027-06-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0120
---

Previous quiz answer — Kubernetes · PDF #119
Topic: What is CoreDNS?
Which component or service most directly matches this requirement?

A. CoreDNS

Why: CoreDNS fits this requirement because its role is DNS-based name resolution for services in a Kubernetes cluster. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: Test resolution from the affected pod using the intended search domains.

Today's Kubernetes scenario quiz · PDF #120

Interview topic: Explain node affinity.

A workload has a toleration for a GPU-node taint, but some replicas still run on general-purpose nodes.

Which explanation and adjustment are correct?

A. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.
B. A PodDisruptionBudget selects the node hardware.
C. Removing all resource requests guarantees GPU placement.
D. A toleration always forces pods onto the tainted nodes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
