---
date: 2027-02-07
slot: 02:00
format: mcq
status: scheduled
questionId: devsecops-11
---

Previous quiz answer — DSA
Which data structure is a strong fit?

C. Disjoint-set union with path compression and union by rank or size

Why: DSU tracks connected components. If find(u) equals find(v), adding an undirected edge between them creates a cycle under the graph’s edge conventions. Path compression and union by rank or size give near-constant amortized operations.

Practical takeaway: State whether self-loops and parallel edges are allowed. This test does not solve directed-cycle detection.

Today's DevSecOps scenario quiz

A rollout introduces a serious regression. An operator asks for emergency production access while the standard deployment identity is unavailable.

Which access model best supports the incident while preserving accountability?

A. A permanent admin password shared in team chat
B. A documented break-glass path with time-limited access, approval where feasible and complete audit logging
C. Anonymous production access until the incident ends
D. Disable identity checks during all outages

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevSecOps #CloudSecurity #DevOps
