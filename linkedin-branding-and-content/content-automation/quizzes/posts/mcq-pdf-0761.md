---
date: 2029-03-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0761
---

Previous quiz answer — Linux, Networking & Security · PDF #760
Topic: Design a zero-trust infrastructure.
Which response is most appropriate?

C. Contain exposure by revoking or rotating access, preserve relevant evidence, assess scope and coordinate the incident response.

Why: Credential exposure requires containment and investigation, not merely file deletion. Preserve useful evidence, examine access and affected resources, and coordinate recovery under incident ownership. Avoid destructive actions that unnecessarily erase evidence.

Practical takeaway: Verify the old credential is rejected and track all consumers that need the replacement.

Today's System Design scenario quiz · PDF #761

Interview topic: What is system design?

Two services share a data field but interpret its meaning differently. A schema-compatible release silently changes business behavior for one consumer.

Which design practice most directly reduces this contract risk?

A. Treat unchanged JSON field names as proof of unchanged semantics.
B. Let every consumer write directly into another service’s database.
C. Split the application into more services without clarifying boundaries.
D. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
