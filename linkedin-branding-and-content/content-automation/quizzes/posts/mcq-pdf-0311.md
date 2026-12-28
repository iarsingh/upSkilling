---
date: 2027-12-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0311
---

Previous quiz answer — CI/CD & GitOps · PDF #310
Topic: Explain drift detection in GitOps.
Why does this happen, and how should the intended change be retained?

D. The controller reconciles declared desired state; record the intended change in the approved source of truth.

Why: Reconciliation compares live resources with declared desired state. Emergency changes need an explicit process to update that state and preserve an audit trail. The source of truth and reconciliation policy should be documented.

Practical takeaway: After emergency recovery, reconcile the durable configuration so the next sync does not undo the fix.

Today's CI/CD & GitOps scenario quiz · PDF #311

Interview topic: What is sealed secrets?

A service credential is rotated in the secret store, but long-running clients continue using the previous value and begin failing.

Which rotation design best addresses this failure?

A. Commit the replacement credential to source control for easier rollout.
B. Update the store and assume every client automatically reloads it.
C. Keep all historical credentials valid forever.
D. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
