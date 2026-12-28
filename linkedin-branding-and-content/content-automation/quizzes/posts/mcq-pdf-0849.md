---
date: 2029-06-12
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0849
---

Previous quiz answer — System Design · PDF #848
Topic: Explain workflow orchestration.
Which design best supports safe workflow recovery?

A. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.

Why: Orchestration coordinates dependencies and retries, but safe side effects still require deliberate design. Cache keys must reflect relevant code, data and configuration; a cached result is valid only under those inputs.

Practical takeaway: Test a crash after output creation but before the orchestrator records success.

Today's System Design scenario quiz · PDF #849

Interview topic: What is distributed tracing architecture?

A request crosses three services, but each service creates an unrelated trace, making the slow dependency difficult to identify.

Which instrumentation change addresses the missing request path?

A. Record sensitive request bodies in every span by default.
B. Propagate trace context across service and asynchronous boundaries while instrumenting relevant spans.
C. Set every request to the same trace ID.
D. Collect only host CPU data and infer the exact request path.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
