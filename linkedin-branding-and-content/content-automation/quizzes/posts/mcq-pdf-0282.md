---
date: 2029-02-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0282
---

Previous quiz answer — CI/CD & GitOps · PDF #281
Topic: What is FluxCD?
Why does this happen, and how should the intended change be retained?

B. The controller reconciles declared desired state; record the intended change in the approved source of truth.

Why: Reconciliation compares live resources with declared desired state. Emergency changes need an explicit process to update that state and preserve an audit trail. The source of truth and reconciliation policy should be documented.

Practical takeaway: After emergency recovery, reconcile the durable configuration so the next sync does not undo the fix.

Today's CI/CD & GitOps scenario quiz · PDF #282

Interview topic: Explain rollback in GitOps.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Rebuild a different artifact during promotion without repeating validation.
B. Compare only the number of deployment steps completed.
C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
D. Continue to full traffic because the build passed.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
