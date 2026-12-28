---
date: 2027-02-11
slot: 02:00
format: mcq
status: scheduled
questionId: devsecops-12
---

Previous quiz answer — DSA
Which approach achieves expected O(n) time?

C. Prefix sums with a hash map of previously seen prefix-sum frequencies

Why: For each prefix sum S, count earlier prefixes equal to S minus target. Seed the map with prefix sum zero having frequency one. Store frequencies rather than presence because repeated prefixes represent different valid subarrays.

Practical takeaway: Negative numbers invalidate the simple monotonic sliding-window rule. Check integer overflow in fixed-width implementations.

Today's DevSecOps scenario quiz

An audit log records every API request body. It now contains access tokens and customer personal data that support staff can search.

Which change best reduces unnecessary exposure while preserving useful evidence?

A. Delete all audit logs permanently
B. Collect only required fields, redact sensitive values and restrict access and retention
C. Move the same unrestricted data to a new dashboard
D. Encode tokens with Base64 before logging

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevSecOps #CloudSecurity #DevOps
