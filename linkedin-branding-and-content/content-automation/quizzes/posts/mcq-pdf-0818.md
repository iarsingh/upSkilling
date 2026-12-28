---
date: 2029-05-12
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0818
---

Previous quiz answer — System Design · PDF #817
Topic: What is cold start?
What should drive the runtime decision?

D. Compare workload requirements, operational ownership, scaling behavior and isolation constraints before choosing a managed runtime or cluster.

Why: A container format does not determine the required hosting platform. Managed services trade infrastructure responsibility against platform constraints. Establish workload fit, resource limits, connectivity and operational requirements before adopting a runtime.

Practical takeaway: Test a representative workload on the candidate runtime, including startup, networking and failure behavior.

Today's System Design scenario quiz · PDF #818

Interview topic: Explain API throttling.

A noisy tenant consumes most request capacity. A global request limit prevents overload but also rejects healthy tenants.

Which policy better protects fairness and total capacity?

A. Remove the overall limit whenever one tenant is throttled.
B. Use only a client-supplied arbitrary tenant name as the trust boundary.
C. Combine trusted per-tenant limits with an overall service-capacity limit and defined burst behavior.
D. Retry throttled requests immediately without respecting the response policy.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
