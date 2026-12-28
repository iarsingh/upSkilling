---
date: 2027-11-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0284
---

Previous quiz answer — CI/CD & GitOps · PDF #283
Topic: What is image automation?
Which foundation should be established before broad rollout?

D. Define scoped identity, trusted release artifacts, observable service objectives and a tested recovery path for the target workload.

Why: Platform readiness requires a coherent operating model across access, delivery, observability and recovery. Tool selection should implement explicit requirements. Validate the real workload path and document the boundaries and owners.

Practical takeaway: Run one representative release and one bounded failure-recovery exercise before extending the platform.

Today's CI/CD & GitOps scenario quiz · PDF #284

Interview topic: Explain webhook triggers.

An untrusted pull request can modify code executed by a build job that also has production credentials.

Which boundary should be enforced?

A. Assume a self-hosted runner is isolated after every build without checking cleanup.
B. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.
C. Share one permanent administrator credential among all jobs.
D. Mask secrets in logs while allowing the untrusted script to read them.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
