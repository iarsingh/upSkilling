---
date: 2032-04-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0781
---

Previous quiz answer — System Design · PDF #780
Topic: Explain service discovery.
What should you check before replacing the networking plugin?

C. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's System Design scenario quiz · PDF #781

Interview topic: What is circuit breaker?

A slow dependency causes request threads and retry traffic to accumulate until otherwise healthy features become unavailable.

Which set of controls best limits the cascading impact?

A. Use one unbounded shared worker pool for all dependencies.
B. Retry indefinitely in every service layer.
C. Increase timeouts without considering the caller’s deadline.
D. Use deadlines, bounded concurrency and retries, and appropriate circuit breaking or fallback with isolated resource budgets.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
