---
date: 2027-02-14
slot: 02:00
format: mcq
status: scheduled
questionId: devsecops-06
---

Previous quiz answer — DSA
With a min-heap of size k, what is the time complexity of scanning n values to retain the k largest, for 2 ≤ k ≤ n?

A. O(n log k)

Why: Keep the current k largest elements in a min-heap. Each qualifying value replaces the heap minimum in O(log k), giving O(n log k) total time and O(k) auxiliary space.

Practical takeaway: State the assumptions, derive the complexity, and test a boundary case before implementing.

Today's DevSecOps scenario quiz

A release is urgent, but the artifact fails a mandatory deployment policy. The build log currently prints a warning and continues to production.

A deployment fails a required security policy check. Which pipeline behavior makes the guardrail effective?

A. Log a warning and deploy anyway
B. Block promotion and provide the violated rule and remediation details
C. Skip the check on the default branch
D. Automatically grant the missing privileges

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevSecOps #CloudSecurity #DevOps
