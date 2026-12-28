---
date: 2027-01-09
slot: 02:00
format: mcq
status: scheduled
questionId: devsecops-02
---

Previous quiz answer — DSA
What is the worst-case time complexity of binary search on a sorted random-access array of n elements?

D. O(log n)

Why: Each comparison removes about half of the remaining search interval. After k steps, about n / 2^k candidates remain, so the number of steps grows logarithmically.

Practical takeaway: State the assumptions, derive the complexity, and test a boundary case before implementing.

Today's DevSecOps scenario quiz

Your release pipeline tested one container image, but production deploys the latest tag. A later registry push changes what that tag points to before the rollout starts.

Which control directly checks whether a deployed image matches a specific expected build artifact?

A. Deploy the mutable latest tag
B. Pin the image digest and verify its trusted signature or provenance
C. Increase the container memory limit
D. Disable the registry audit log

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevSecOps #CloudSecurity #DevOps
