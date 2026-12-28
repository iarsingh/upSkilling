---
date: 2029-04-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0780
---

Previous quiz answer — System Design · PDF #779
Topic: What is API gateway?
Which layered response best protects the service?

C. Apply suitable edge filtering and request limits while measuring backend health and legitimate-user impact.

Why: Load balancing distributes traffic; filtering, caching, throttling and authorization have different purposes. Apply controls at appropriate boundaries and verify that they do not block legitimate traffic or expose private responses.

Practical takeaway: Monitor accepted and rejected traffic by relevant dimensions and retain a safe rollback for overly broad rules.

Today's System Design scenario quiz · PDF #780

Interview topic: Explain service discovery.

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Increase the HPA maximum without checking port configuration.
B. Assume Running means every pod is ready to receive traffic.
C. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.
D. Change the CNI immediately without examining endpoints.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
