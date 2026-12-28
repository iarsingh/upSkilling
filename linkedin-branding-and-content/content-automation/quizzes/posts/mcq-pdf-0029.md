---
date: 2027-06-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0029
---

Previous quiz answer — MLOps · PDF #28
Topic: Explain ROC-AUC.
What does ROC-AUC principally summarize?

C. Ranking discrimination across thresholds using true-positive and false-positive rates.

Why: ROC-AUC summarizes the ROC curve and reflects how well positive examples rank above negatives. It does not establish calibration or performance at a specific threshold. For rare positives, inspect precision-recall behavior as well.

Practical takeaway: Report metrics at the actual operating threshold alongside aggregate ranking metrics.

Today's MLOps scenario quiz · PDF #29

Interview topic: What is model latency?

An inference API meets average latency targets, but its p99 latency rises sharply when requests contain large payloads and the model is cold.

What should the team measure before selecting an optimization?

A. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.
B. Compare only average latency from a warm single-request test.
C. Choose an optimization solely from the model’s parameter count.
D. Increase batch size without measuring request deadlines.

Which option would you choose, and why? The answer will appear in the next quiz post.

#MLOps #MachineLearning #AIEngineering
