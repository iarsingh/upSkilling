---
date: 2031-01-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0589
---

Previous quiz answer — GCP & Cloud · PDF #588
Topic: Explain Vertex AI Pipelines.
Which design best supports a reliable analytical pipeline?

B. Version schemas and transformations, validate inputs and outputs, and make backfills traceable and safe to repeat.

Why: Managed compute and orchestration do not remove responsibility for data semantics. Record lineage, validate contracts, define replay behavior and control backfill load. Storage, processing and orchestration products solve different parts of the pipeline.

Practical takeaway: Reconcile counts and key business aggregates before and after a representative backfill.

Today's GCP & Cloud scenario quiz · PDF #589

Interview topic: What is AI Platform?

A data platform reprocesses historical records after a schema change, and downstream reports silently mix incompatible transformations.

Which design best supports a reliable analytical pipeline?

A. Treat a completed batch job as proof that every output is correct.
B. Overwrite historical results without recording the transformation version.
C. Version schemas and transformations, validate inputs and outputs, and make backfills traceable and safe to repeat.
D. Skip data-quality checks when the platform is managed.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
