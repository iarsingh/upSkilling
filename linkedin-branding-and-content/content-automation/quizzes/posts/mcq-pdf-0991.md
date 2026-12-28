---
date: 2029-11-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0991
---

Previous quiz answer — SRE & Engineering Judgement · PDF #990
Topic: Describe migrating from monolith to microservices.
Which design practice most directly reduces this contract risk?

A. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's SRE & Engineering Judgement scenario quiz · PDF #991

Interview topic: Explain designing an ML platform for millions of users.

A model passes an offline evaluation, but the team cannot identify the exact training data, preprocessing code and environment that produced the deployed artifact.

Which change most directly makes the release reproducible and traceable?

A. Keep only the final evaluation score in a dashboard.
B. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.
C. Store the training script without recording inputs or dependencies.
D. Record the model name but overwrite its artifact on each release.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
