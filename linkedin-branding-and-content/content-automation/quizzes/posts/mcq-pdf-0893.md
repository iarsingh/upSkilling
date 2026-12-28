---
date: 2033-01-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0893
---

Previous quiz answer — SRE & Engineering Judgement · PDF #892
Topic: Describe node pressure handling.
Which combination best supports that goal?

B. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.

Why: PDBs constrain supported voluntary evictions; they do not prevent involuntary failures. Resource requests affect scheduling, limits constrain usage, and available replacement capacity matters during a drain.

Practical takeaway: Run a controlled drain and verify replacement pods become ready without violating the service objective.

Today's SRE & Engineering Judgement scenario quiz · PDF #893

Interview topic: Explain cluster autoscaler issues.

HPA increases desired replicas during a spike, but new pods remain Pending because existing nodes cannot satisfy their resource requests.

Which response addresses both workload and infrastructure scaling?

A. Raise the HPA maximum alone and assume nodes are added automatically in every configuration.
B. Use a PDB as the mechanism for adding node capacity.
C. Inspect pending-pod scheduling constraints and node-pool limits while verifying HPA metrics and resource requests.
D. Remove requests so the scheduler cannot account for workload demand.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
