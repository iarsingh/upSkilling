---
date: 2029-04-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0803
---

Previous quiz answer — System Design · PDF #802
Topic: Explain tracing in microservices.
Which design practice most directly reduces this contract risk?

B. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's System Design scenario quiz · PDF #803

Interview topic: What is service mesh?

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Increase the HPA maximum without checking port configuration.
B. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.
C. Change the CNI immediately without examining endpoints.
D. Assume Running means every pod is ready to receive traffic.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
