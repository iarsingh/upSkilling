---
date: 2033-01-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0895
---

Previous quiz answer — SRE & Engineering Judgement · PDF #894
Topic: Describe API latency troubleshooting.
Which investigation is strongest?

C. Correlate request timing, dependency errors and release events across the affected path, while checking the quality and sampling of the evidence.

Why: Temporal correlation helps form hypotheses but is not proof of causation. Trace the first failing or saturated boundary, check sampling blind spots and validate with a controlled change or reproduction where feasible.

Practical takeaway: Keep the hypothesis, supporting evidence and next discriminating test explicit during debugging.

Today's SRE & Engineering Judgement scenario quiz · PDF #895

Interview topic: Explain a database bottleneck issue.

A customer-facing application needs durable transactional writes, a low-latency cache and long-term object storage. A proposal uses one component for all three without documenting guarantees.

Which design review question is most important?

A. Assume object storage provides the same transaction interface as a relational database.
B. Identify each access pattern and required consistency, durability and recovery semantics before selecting the storage role.
C. Assume a cache is always a durable system of record.
D. Choose only by storage price per gigabyte.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
