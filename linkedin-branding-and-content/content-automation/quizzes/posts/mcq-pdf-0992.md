---
date: 2029-11-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0992
---

Previous quiz answer — SRE & Engineering Judgement · PDF #991
Topic: Explain designing an ML platform for millions of users.
Which change most directly makes the release reproducible and traceable?

B. Link immutable model artifacts to dataset versions, code revisions, parameters and environment definitions.

Why: Reproducibility requires a linked record of code, data, configuration and environment, not just the model file. Lineage lets an investigator trace an output to its inputs; it does not guarantee deterministic hardware execution.

Practical takeaway: Re-run one recorded training configuration and verify its inputs, artifact identity and expected metric tolerance.

Today's SRE & Engineering Judgement scenario quiz · PDF #992

Interview topic: Describe scaling Kafka infrastructure.

A consumer writes a result successfully, then crashes before acknowledging the message. The broker delivers the same message again.

Which consumer design makes this failure safer?

A. Use a durable operation identifier and idempotent processing or atomic deduplication around the side effect.
B. Assume every broker guarantees exactly-once external side effects by default.
C. Increase retry count without considering duplicate side effects.
D. Acknowledge before any durable work and accept silent data loss.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
