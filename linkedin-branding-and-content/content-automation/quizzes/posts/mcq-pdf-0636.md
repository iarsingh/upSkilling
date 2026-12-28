---
date: 2028-11-11
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0636
---

Previous quiz answer — GCP & Cloud · PDF #635
Topic: What is standard GKE?
What should drive the runtime decision?

B. Compare workload requirements, operational ownership, scaling behavior and isolation constraints before choosing a managed runtime or cluster.

Why: A container format does not determine the required hosting platform. Managed services trade infrastructure responsibility against platform constraints. Establish workload fit, resource limits, connectivity and operational requirements before adopting a runtime.

Practical takeaway: Test a representative workload on the candidate runtime, including startup, networking and failure behavior.

Today's GCP & Cloud scenario quiz · PDF #636

Interview topic: Explain node pools.

A workload has a toleration for a GPU-node taint, but some replicas still run on general-purpose nodes.

Which explanation and adjustment are correct?

A. A toleration always forces pods onto the tainted nodes.
B. Removing all resource requests guarantees GPU placement.
C. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.
D. A PodDisruptionBudget selects the node hardware.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
