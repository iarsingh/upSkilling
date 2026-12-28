---
date: 2027-11-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0276
---

Previous quiz answer — CI/CD & GitOps · PDF #275
Topic: What are GitHub runners?
Which boundary should be enforced?

B. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.

Why: A workflow runner executes submitted code. Log masking cannot stop a script from exfiltrating a secret it can read. Separate trust levels, constrain identity and ensure runner isolation and cleanup match the workload.

Practical takeaway: Test a fork or untrusted branch path to verify that privileged secrets and internal network access are unavailable.

Today's CI/CD & GitOps scenario quiz · PDF #276

Interview topic: Explain reusable workflows.

An untrusted pull request can modify code executed by a build job that also has production credentials.

Which boundary should be enforced?

A. Mask secrets in logs while allowing the untrusted script to read them.
B. Assume a self-hosted runner is isolated after every build without checking cleanup.
C. Share one permanent administrator credential among all jobs.
D. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
