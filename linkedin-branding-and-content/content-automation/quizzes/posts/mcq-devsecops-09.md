---
date: 2027-01-30
slot: 02:00
format: mcq
status: scheduled
questionId: devsecops-09
---

Previous quiz answer — DSA
What is a standard O(n log n) approach?

B. Sort by start time, then scan and extend the current merged end

Why: Sorting places potentially overlapping intervals next to each other. During the scan, merge when the next start is at most the current end, updating the end with the maximum endpoint. Otherwise start a new result interval.

Practical takeaway: Test empty input, nested intervals, equal starts and touching endpoints. The endpoint convention changes the merge condition.

Today's DevSecOps scenario quiz

A release includes a vulnerable library. A team requests an exception because the feature is urgent, but there is no documented owner or remediation deadline.

Which exception process is most defensible?

A. Accept it forever after a chat message
B. Disable vulnerability checks for the repository
C. Document risk, compensating controls, an approving owner and an expiry with remediation tracking
D. Rename the dependency so the scanner does not detect it

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevSecOps #CloudSecurity #DevOps
