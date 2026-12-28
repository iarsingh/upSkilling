---
date: 2027-02-02
slot: 02:00
format: mcq
status: scheduled
questionId: dsa-09
---

Previous quiz answer — FDE
What should the implementation do?

B. Enforce source-equivalent authorization before retrieval and tool execution

Why: Authorization belongs in the retrieval and tool boundary, using the caller’s permitted scope. A model prompt is not an access-control mechanism. Preserve permissions through indexing, caching and logging, and test denied requests.

Practical takeaway: Make permission checks deterministic and verify that caches cannot return results under the wrong user scope.

Today's DSA scenario quiz

Build tasks form a directed dependency graph. You must find a valid build order or report a cycle.

Which approach fits this requirement?

A. Sort task names alphabetically
B. Use Kahn’s topological sort and check whether all vertices were processed
C. Use binary search on task count
D. Run an arbitrary traversal and ignore back edges

Which option would you choose, and why? The answer will appear in the next quiz post.

#DSA #Algorithms #InterviewPrep
