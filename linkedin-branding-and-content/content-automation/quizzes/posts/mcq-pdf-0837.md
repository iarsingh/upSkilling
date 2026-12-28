---
date: 2029-05-31
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0837
---

Previous quiz answer — System Design · PDF #836
Topic: Explain data lake architecture.
Which design best supports a reliable analytical pipeline?

C. Version schemas and transformations, validate inputs and outputs, and make backfills traceable and safe to repeat.

Why: Managed compute and orchestration do not remove responsibility for data semantics. Record lineage, validate contracts, define replay behavior and control backfill load. Storage, processing and orchestration products solve different parts of the pipeline.

Practical takeaway: Reconcile counts and key business aggregates before and after a representative backfill.

Today's System Design scenario quiz · PDF #837

Interview topic: What is lakehouse?

A data platform reprocesses historical records after a schema change, and downstream reports silently mix incompatible transformations.

Which design best supports a reliable analytical pipeline?

A. Overwrite historical results without recording the transformation version.
B. Version schemas and transformations, validate inputs and outputs, and make backfills traceable and safe to repeat.
C. Treat a completed batch job as proof that every output is correct.
D. Skip data-quality checks when the platform is managed.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
