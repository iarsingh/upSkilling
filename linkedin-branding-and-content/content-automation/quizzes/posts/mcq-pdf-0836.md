---
date: 2029-05-30
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0836
---

Previous quiz answer — System Design · PDF #835
Topic: What is platform scalability challenge?
What should the team evaluate before adding more capacity?

B. Measure key and access skew, then assess a partitioning or isolation strategy that preserves required query semantics.

Why: Horizontal capacity helps only when work can be distributed. Hot keys and indivisible operations can limit scale. Splitting a tenant may improve writes while increasing read fan-out or coordination cost.

Practical takeaway: Benchmark the hottest key or tenant, not just average throughput across the cluster.

Today's System Design scenario quiz · PDF #836

Interview topic: Explain data lake architecture.

A data platform reprocesses historical records after a schema change, and downstream reports silently mix incompatible transformations.

Which design best supports a reliable analytical pipeline?

A. Treat a completed batch job as proof that every output is correct.
B. Skip data-quality checks when the platform is managed.
C. Version schemas and transformations, validate inputs and outputs, and make backfills traceable and safe to repeat.
D. Overwrite historical results without recording the transformation version.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
