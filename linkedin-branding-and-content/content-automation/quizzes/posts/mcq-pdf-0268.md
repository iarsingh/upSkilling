---
date: 2027-11-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0268
---

Previous quiz answer — CI/CD & GitOps · PDF #267
Topic: What are GitOps principles?
Why does this happen, and how should the intended change be retained?

D. The controller reconciles declared desired state; record the intended change in the approved source of truth.

Why: Reconciliation compares live resources with declared desired state. Emergency changes need an explicit process to update that state and preserve an audit trail. The source of truth and reconciliation policy should be documented.

Practical takeaway: After emergency recovery, reconcile the durable configuration so the next sync does not undo the fix.

Today's CI/CD & GitOps scenario quiz · PDF #268

Interview topic: Explain Jenkins architecture.

An untrusted pull request can modify code executed by a build job that also has production credentials.

Which boundary should be enforced?

A. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.
B. Share one permanent administrator credential among all jobs.
C. Mask secrets in logs while allowing the untrusted script to read them.
D. Assume a self-hosted runner is isolated after every build without checking cleanup.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
