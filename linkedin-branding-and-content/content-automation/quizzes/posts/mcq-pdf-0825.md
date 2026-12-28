---
date: 2032-07-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0825
---

Previous quiz answer — System Design · PDF #824
Topic: Explain canary analysis.
Which rollout control best limits customer impact?

D. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's System Design scenario quiz · PDF #825

Interview topic: What is workload isolation?

A slow dependency causes request threads and retry traffic to accumulate until otherwise healthy features become unavailable.

Which set of controls best limits the cascading impact?

A. Increase timeouts without considering the caller’s deadline.
B. Retry indefinitely in every service layer.
C. Use one unbounded shared worker pool for all dependencies.
D. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
