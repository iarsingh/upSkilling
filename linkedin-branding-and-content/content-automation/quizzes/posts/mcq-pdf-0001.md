---
date: 2027-04-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0001
---

Previous quiz answer — DSA
Which algorithm is appropriate?

B. Dijkstra’s algorithm with an adjacency list and priority queue

Why: Dijkstra’s algorithm repeatedly expands the smallest tentative distance. With an adjacency list and binary heap, the usual bound is O((V + E) log V). Its greedy correctness depends on non-negative edge weights.

Practical takeaway: Skip stale heap entries when using duplicate queue entries, and use a different suitable algorithm if negative edges are allowed.

Today's MLOps scenario quiz · PDF #1

Interview topic: What is MLOps?

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Record the model name but overwrite its artifact on each release.
B. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
C. Keep only the final evaluation score in a dashboard.
D. Store the training script without recording inputs or dependencies.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
