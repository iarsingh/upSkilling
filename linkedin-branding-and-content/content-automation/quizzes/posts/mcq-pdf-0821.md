---
date: 2032-07-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0821
---

Previous quiz answer — System Design · PDF #820
Topic: Explain chaos engineering.
What should be established before the experiment?

B. A testable hypothesis, bounded blast radius, observability, authorization and explicit abort and recovery procedures.

Why: Resilience experiments should produce evidence about a defined failure response. Start with controlled environments and limited scope as appropriate, and stop when guardrails are crossed. A failure injection without a hypothesis is not a useful experiment.

Practical takeaway: Practise abort and recovery paths before exposing customer traffic to a new experiment.

Today's System Design scenario quiz · PDF #821

Interview topic: What is graceful degradation?

A slow dependency causes request threads and retry traffic to accumulate until otherwise healthy features become unavailable.

Which set of controls best limits the cascading impact?

A. Increase timeouts without considering the caller’s deadline.
B. Retry indefinitely in every service layer.
C. Use one unbounded shared worker pool for all dependencies.
D. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
