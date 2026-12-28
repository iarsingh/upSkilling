---
date: 2031-05-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0637
---

Previous quiz answer — GCP & Cloud · PDF #636
Topic: Explain node pools.
Which explanation and adjustment are correct?

C. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.

Why: Taints repel pods unless tolerated. A toleration is permission, not a placement requirement. Node affinity or selectors constrain placement, and hardware resources must also be requested appropriately.

Practical takeaway: Check all scheduling constraints together, including resources, affinity, taints and topology.

Today's GCP & Cloud scenario quiz · PDF #637

Interview topic: What is private GKE cluster?

A private workload has no public IP but needs approved outbound access and controlled connectivity to internal services.

Which network design is most defensible?

A. Allow unrestricted inbound traffic to repair any outbound problem.
B. Map routes, DNS, egress and identity requirements explicitly, then allow only the required paths and verify them.
C. Assume private IP addresses alone enforce every access restriction.
D. Treat NAT as a complete application authorization mechanism.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
