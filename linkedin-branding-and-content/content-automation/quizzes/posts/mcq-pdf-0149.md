---
date: 2028-04-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0149
---

Previous quiz answer — Kubernetes · PDF #148
Topic: Explain rollback in Kubernetes.
Which rollout control best limits customer impact?

B. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.

Why: Progressive exposure limits blast radius only when coupled with meaningful comparison metrics and a stop or rollback path. Database and external side effects may require additional recovery design.

Practical takeaway: Practise rollback with a compatible schema and test what happens to in-flight work.

Today's Kubernetes scenario quiz · PDF #149

Interview topic: What is kubectl?

A pod repeatedly restarts after a rollout. Its current log is empty because the failing process exits quickly.

Which evidence should you collect first?

A. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.
B. Increase every limit without checking the failure reason.
C. Delete all affected pods before preserving evidence.
D. Grant cluster-admin to the application as the first fix.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
