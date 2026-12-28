---
date: 2029-05-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0827
---

Previous quiz answer — System Design · PDF #826
Topic: Explain platform reliability.
Which incident response is strongest?

C. Assign incident roles, assess impact, coordinate a safe mitigation, and preserve a timeline for follow-up learning.

Why: Restore service with controlled actions while preserving enough evidence to investigate. Incident leadership coordinates technical work and communication. A later blameless review should identify contributing conditions and track concrete improvements.

Practical takeaway: State the customer impact, current mitigation, decision owner and next update time.

Today's System Design scenario quiz · PDF #827

Interview topic: What is blast radius?

A slow dependency causes request threads and retry traffic to accumulate until otherwise healthy features become unavailable.

Which set of controls best limits the cascading impact?

A. Increase timeouts without considering the caller’s deadline.
B. Use one unbounded shared worker pool for all dependencies.
C. Retry indefinitely in every service layer.
D. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
