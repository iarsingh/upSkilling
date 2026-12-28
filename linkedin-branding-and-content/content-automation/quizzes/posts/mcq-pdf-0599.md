---
date: 2031-02-15
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0599
---

Previous quiz answer — GCP & Cloud · PDF #598
Topic: Explain autoscaling in GCP.
Which response addresses both workload and infrastructure scaling?

C. Inspect pending-pod scheduling constraints and node-pool limits while verifying HPA metrics and resource requests.

Why: HPA changes replica counts, VPA concerns resource sizing, and node autoscaling addresses eligible unschedulable demand under configured limits. These control loops solve different problems and must be tested together.

Practical takeaway: Measure time from a demand spike to ready new capacity, including quota and image-pull delays.

Today's GCP & Cloud scenario quiz · PDF #599

Interview topic: What is preemptible VM?

A cloud bill rises sharply after traffic growth. A proposal buys long-term commitments before identifying idle resources or the stable workload baseline.

What should the team do first?

A. Remove all redundancy regardless of the availability objective.
B. Commit to the current peak footprint without examining usage.
C. Move every workload to interruptible instances without testing recovery.
D. Attribute costs to workloads, measure utilization and demand, then evaluate rightsizing, idle cleanup and purchasing options against reliability needs.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
