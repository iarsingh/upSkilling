---
date: 2028-02-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0355
---

Previous quiz answer — CI/CD & GitOps · PDF #354
Topic: Explain GitOps for Kubernetes.
Why does this happen, and how should the intended change be retained?

B. The controller reconciles declared desired state; record the intended change in the approved source of truth.

Why: Reconciliation compares live resources with declared desired state. Emergency changes need an explicit process to update that state and preserve an audit trail. The source of truth and reconciliation policy should be documented.

Practical takeaway: After emergency recovery, reconcile the durable configuration so the next sync does not undo the fix.

Today's CI/CD & GitOps scenario quiz · PDF #355

Interview topic: What is infra drift?

A planned infrastructure change unexpectedly replaces a stateful database that should have been preserved.

What should happen before apply?

A. Run destroy first to make the plan simpler.
B. Apply immediately because a plan is equivalent to approval.
C. Ignore replacement actions if resource names look familiar.
D. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
