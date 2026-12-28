---
date: 2032-07-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0817
---

Previous quiz answer — System Design · PDF #816
Topic: Explain queue-based scaling.
Which response addresses both workload and infrastructure scaling?

A. Inspect pending-pod scheduling constraints and node-pool limits while verifying HPA metrics and resource requests.

Why: HPA changes replica counts, VPA concerns resource sizing, and node autoscaling addresses eligible unschedulable demand under configured limits. These control loops solve different problems and must be tested together.

Practical takeaway: Measure time from a demand spike to ready new capacity, including quota and image-pull delays.

Today's System Design scenario quiz · PDF #817

Interview topic: What is cold start?

A team is selecting a runtime for an HTTP workload. It has strict startup and networking requirements but limited capacity to operate cluster infrastructure.

What should drive the runtime decision?

A. Select the platform with the most configuration options regardless of team capacity.
B. Assume every serverless runtime has identical startup and network behavior.
C. Choose Kubernetes solely because the application is packaged in a container.
D. Compare workload requirements, operational ownership, scaling behavior and isolation constraints before choosing a managed runtime or cluster.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
