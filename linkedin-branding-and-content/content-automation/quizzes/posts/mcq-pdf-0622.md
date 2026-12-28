---
date: 2028-10-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0622
---

Previous quiz answer — GCP & Cloud · PDF #621
Topic: What is cloud-native design?
Which design practice most directly reduces this contract risk?

B. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's GCP & Cloud scenario quiz · PDF #622

Interview topic: Explain serverless architecture.

A team is selecting a runtime for an HTTP workload. It has strict startup and networking requirements but limited capacity to operate cluster infrastructure.

What should drive the runtime decision?

A. Assume every serverless runtime has identical startup and network behavior.
B. Select the platform with the most configuration options regardless of team capacity.
C. Compare workload requirements, operational ownership, scaling behavior and isolation constraints before choosing a managed runtime or cluster.
D. Choose Kubernetes solely because the application is packaged in a container.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
