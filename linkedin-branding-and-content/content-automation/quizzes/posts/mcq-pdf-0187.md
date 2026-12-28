---
date: 2028-06-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0187
---

Previous quiz answer — Kubernetes · PDF #186
Topic: Explain ephemeral containers.
Which evidence should you collect first?

D. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Why: Crash loops can come from configuration errors, application exits, failed probes or resource exhaustion. Previous logs and termination status distinguish these causes. Use debug access narrowly and preserve useful evidence.

Practical takeaway: Record the deployment revision and exact exit reason so the fix addresses the observed failure.

Today's Kubernetes scenario quiz · PDF #187

Interview topic: What is topology spread constraint?

A workload has a toleration for a GPU-node taint, but some replicas still run on general-purpose nodes.

Which explanation and adjustment are correct?

A. A PodDisruptionBudget selects the node hardware.
B. A toleration permits placement but does not require it; add appropriate node selection or affinity for the required nodes.
C. Removing all resource requests guarantees GPU placement.
D. A toleration always forces pods onto the tainted nodes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
