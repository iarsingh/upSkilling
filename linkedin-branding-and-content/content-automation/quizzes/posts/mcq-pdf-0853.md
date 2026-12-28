---
date: 2029-06-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0853
---

Previous quiz answer — System Design · PDF #852
Topic: Explain scaling bottlenecks.
What should the team evaluate before adding more capacity?

D. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.

Why: Horizontal capacity helps only when work can be distributed. Hot keys and indivisible operations can limit scale. Splitting a tenant may improve writes while increasing read fan-out or coordination cost.

Practical takeaway: Benchmark the hottest key or tenant, not just average throughput across the cluster.

Today's System Design scenario quiz · PDF #853

Interview topic: What is traffic shaping?

A noisy tenant consumes most request capacity. A global request limit prevents overload but also rejects healthy tenants.

Which policy better protects fairness and total capacity?

A. Use only a client-supplied arbitrary tenant name as the trust boundary.
B. Retry throttled requests immediately without respecting the response policy.
C. Combine trusted per-tenant limits with an overall service-capacity limit and defined burst behavior.
D. Remove the overall limit whenever one tenant is throttled.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
