---
date: 2027-12-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0294
---

Previous quiz answer — CI/CD & GitOps · PDF #293
Topic: What is feature branching?
Which change most directly addresses this risk?

A. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.

Why: Training-serving skew can come from different transformations, time windows or data availability. A shared definition helps, but teams must also test point-in-time correctness, schema contracts and freshness.

Practical takeaway: Replay representative requests and compare the exact feature values used during training and serving.

Today's CI/CD & GitOps scenario quiz · PDF #294

Interview topic: Explain merge conflicts.

A long-lived feature branch diverges from the release branch. The team repeatedly resolves large conflicts immediately before deployment.

Which practice most directly reduces integration risk?

A. Use version numbers as a replacement for compatibility testing.
B. Integrate small changes frequently with automated checks and explicit review of conflicting intent.
C. Resolve every conflict by choosing one side without understanding behavior.
D. Keep changes isolated for longer so conflicts grow before review.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
