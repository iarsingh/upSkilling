---
date: 2027-01-22
slot: 02:00
format: mcq
status: scheduled
questionId: devsecops-07
---

Previous quiz answer — DSA
Which method detects a cycle in a singly linked list using O(1) extra space?

C. Floyd's slow and fast pointer method

Why: Advance one pointer by one link and the other by two. If a cycle exists they meet; otherwise the fast pointer reaches the end. Runtime is O(n) with O(1) auxiliary space.

Practical takeaway: State the assumptions, derive the complexity, and test a boundary case before implementing.

Today's DevSecOps scenario quiz

A Kubernetes service runs under a shared service account with permission to read every secret in the cluster. It only needs one namespace-scoped configuration secret.

Which change most directly reduces its access if the workload is compromised?

A. Grant cluster-admin so access failures disappear
B. Create a dedicated service account with narrowly scoped permissions for the required resource
C. Put the shared account token in an environment variable
D. Increase the pod replica count

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevSecOps #CloudSecurity #DevOps
