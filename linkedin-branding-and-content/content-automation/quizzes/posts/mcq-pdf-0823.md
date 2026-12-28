---
date: 2032-07-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0823
---

Previous quiz answer — System Design · PDF #822
Topic: Explain fallback strategies.
Which set of controls best limits the cascading impact?

A. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.

Why: Retries consume capacity and can multiply across layers. Timeouts bound waiting; bulkheads isolate resource use; circuit breakers can stop repeated calls to an unhealthy dependency. Fallbacks must have acceptable semantics.

Practical takeaway: Test a slow dependency and verify unrelated work retains enough capacity to meet its objective.

Today's System Design scenario quiz · PDF #823

Interview topic: What is blue-green architecture?

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Rebuild a different artifact during promotion without repeating validation.
B. Continue to full traffic because the build passed.
C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
D. Compare only the number of deployment steps completed.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
