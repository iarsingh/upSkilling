---
date: 2027-03-31
slot: 02:00
format: mcq
status: scheduled
questionId: dsa-10
---

Previous quiz answer — FDE
What should be part of the design before enabling write-back?

B. An operation identifier, authorization and approval checks, audit evidence and a reconciliation path

Why: A timeout leaves the outcome uncertain. Establish idempotency or deduplication where supported, verify permissions and approval, record the operation, and reconcile ambiguous results. Define recovery when the vendor cannot provide an idempotency guarantee.

Practical takeaway: Test accepted-but-timed-out writes and partial failures. Do not retry a non-idempotent write blindly.

Today's DSA scenario quiz

A service repeatedly receives undirected edges and must detect whether adding an edge connects two vertices already in the same component.

Which data structure is a strong fit?

A. A stack alone
B. A trie of vertex names
C. Disjoint-set union with path compression and union by rank or size
D. A sorted array of edge timestamps

Which option would you choose, and why? The answer will appear in the next quiz post.

#DSA #Algorithms #InterviewPrep
