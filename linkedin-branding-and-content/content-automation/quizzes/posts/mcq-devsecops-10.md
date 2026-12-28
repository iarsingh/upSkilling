---
date: 2027-03-24
slot: 02:00
format: mcq
status: scheduled
questionId: devsecops-10
---

Previous quiz answer — DSA
Which approach fits this requirement?

B. Use Kahn’s topological sort and check whether all vertices were processed

Why: Compute in-degrees, enqueue zero-in-degree tasks and remove their outgoing edges as tasks are processed. If fewer than V vertices are emitted, at least one directed cycle prevents a full order. Complexity is O(V + E).

Practical takeaway: Include disconnected tasks and repeated dependency handling in tests. A topological order need not be unique.

Today's DevSecOps scenario quiz

Production changed outside Terraform, but your pipeline only validates syntax on pull requests. The team discovers the change weeks later during an outage.

What additional control directly improves drift detection?

A. Run a scheduled read-only plan and alert on unexpected differences
B. Delete the state file every night
C. Automatically apply every detected change without review
D. Skip state locking to make plans faster

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevSecOps #CloudSecurity #DevOps
