---
date: 2027-07-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0162
---

Previous quiz answer — Kubernetes · PDF #161
Topic: What is pod disruption budget?
Which component or service most directly matches this requirement?

B. PodDisruptionBudget

Why: PodDisruptionBudget fits this requirement because its role is constraints on supported voluntary pod evictions to retain declared availability. The alternatives have different primary responsibilities; selecting a component does not by itself establish a secure, reliable configuration.

Practical takeaway: A budget cannot prevent all involuntary failures; test drains with replacement capacity.

Today's Kubernetes scenario quiz · PDF #162

Interview topic: Explain resource requests.

A three-replica service must keep at least two ready replicas during a planned node drain.

Which combination best supports that goal?

A. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.
B. Place all replicas on one node and set minAvailable to three before draining it.
C. Use a PDB as a guarantee against every node or zone failure.
D. Assume container memory limits reserve physical memory on every node.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
