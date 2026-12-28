---
date: 2027-02-13
slot: 02:00
format: mcq
status: scheduled
questionId: fde-12
---

Previous quiz answer — System Design
What should you evaluate?

C. A partitioning scheme that splits the hot tenant’s workload while preserving required query patterns

Why: Capacity is limited by the busiest partition, not just total cluster size. Consider a composite or sharded key, caching or separate hot-tenant placement, and evaluate how those choices affect reads, ordering and transactions.

Practical takeaway: Measure key distribution and access patterns first. Splitting writes may require scatter-gather reads or a new aggregation strategy.

Today's FDE scenario quiz

A sponsor asks you to expand a pilot to ten teams, but the original workflow still has unresolved exceptions and no rollback drill has been completed.

Which rollout proposal is strongest?

A. Expand immediately because the demo succeeded
B. Use staged cohorts with explicit success and stop criteria, ownership and a tested rollback path
C. Turn off exception reporting
D. Let each team invent its own undocumented deployment

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
