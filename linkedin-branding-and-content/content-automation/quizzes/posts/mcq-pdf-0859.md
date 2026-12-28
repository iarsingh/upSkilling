---
date: 2029-06-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0859
---

Previous quiz answer — System Design · PDF #858
Topic: Design a global-scale Kubernetes platform.
Which architecture review best exposes the remaining single point of failure?

C. Map the full dependency and recovery path across regions, then test failure-domain independence and failover.

Why: Availability depends on the complete dependency graph, not just workload replica count. Identity, state, networking, artifact access and operational control paths can share hidden failure domains.

Practical takeaway: Test application service and recovery operations during a simulated regional dependency failure.

Today's System Design scenario quiz · PDF #859

Interview topic: Design an enterprise MLOps platform.

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
B. Keep only the final evaluation score in a dashboard.
C. Store the training script without recording inputs or dependencies.
D. Record the model name but overwrite its artifact on each release.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
