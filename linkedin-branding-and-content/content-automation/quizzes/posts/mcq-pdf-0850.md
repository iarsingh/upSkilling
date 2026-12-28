---
date: 2032-09-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0850
---

Previous quiz answer — System Design · PDF #849
Topic: What is distributed tracing architecture?
Which instrumentation change addresses the missing request path?

B. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.

Why: Distributed traces link spans through context propagation. Instrumentation needs consistent semantics, privacy controls and sampling. Sampling decisions affect which requests remain visible; tracing complements metrics and logs.

Practical takeaway: Send a known request through the full path and verify connected spans and timing boundaries.

Today's System Design scenario quiz · PDF #850

Interview topic: Explain observability pipeline design.

Centralized logs help diagnose incidents, but unrestricted request-body capture is storing credentials and personal data.

Which pipeline design better balances investigation and exposure?

A. Collect every payload permanently because storage is inexpensive.
B. Base64-encode secrets and treat them as safely anonymized.
C. Delete all diagnostic metadata regardless of operational need.
D. Collect necessary structured evidence, redact sensitive values early, and enforce access and retention limits.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
