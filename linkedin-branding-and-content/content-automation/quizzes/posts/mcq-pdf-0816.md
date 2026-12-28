---
date: 2032-07-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0816
---

Previous quiz answer — System Design · PDF #815
Topic: What is autoscaling strategy?
Which response addresses both workload and infrastructure scaling?

B. Inspect pending-pod scheduling constraints and node-pool limits while verifying HPA metrics and resource requests.

Why: HPA changes replica counts, VPA concerns resource sizing, and node autoscaling addresses eligible unschedulable demand under configured limits. These control loops solve different problems and must be tested together.

Practical takeaway: Measure time from a demand spike to ready new capacity, including quota and image-pull delays.

Today's System Design scenario quiz · PDF #816

Interview topic: Explain queue-based scaling.

HPA increases desired replicas during a spike, but new pods remain Pending because existing nodes cannot satisfy their resource requests.

Which response addresses both workload and infrastructure scaling?

A. Inspect pending-pod scheduling constraints and node-pool limits while verifying HPA metrics and resource requests.
B. Remove requests so the scheduler cannot account for workload demand.
C. Raise the HPA maximum alone and assume nodes are added automatically in every configuration.
D. Use a PDB as the mechanism for adding node capacity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
