---
date: 2032-09-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0848
---

Previous quiz answer — System Design · PDF #847
Topic: What is API-first design?
Which design practice most directly reduces this contract risk?

D. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's System Design scenario quiz · PDF #848

Interview topic: Explain workflow orchestration.

A multi-step data workflow fails after writing an output. A retry risks duplicating that output, and downstream steps cannot tell whether it is complete.

Which design best supports safe workflow recovery?

A. Use explicit dependencies, durable run metadata and idempotent or transactionally committed step outputs.
B. Infer completion solely from the existence of an empty output folder.
C. Store all state only in the worker’s memory.
D. Restart every step blindly and overwrite unrelated runs.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
