---
date: 2028-01-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0341
---

Previous quiz answer — CI/CD & GitOps · PDF #340
Topic: Explain rollback automation.
Which rollout control best limits customer impact?

D. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's CI/CD & GitOps scenario quiz · PDF #341

Interview topic: What is feature flag?

A newly deployed feature causes a business regression, while the rest of the release is healthy.

Which prepared mechanism can reduce impact without requiring a full binary rollback?

A. Deleting release history to hide the regression.
B. A flag treated as a replacement for authorization on sensitive actions.
C. A tested feature flag that disables the affected path while preserving compatible behavior.
D. An untested configuration toggle whose side effects are unknown.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
