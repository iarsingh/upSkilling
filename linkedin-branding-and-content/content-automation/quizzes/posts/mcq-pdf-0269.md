---
date: 2027-11-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0269
---

Previous quiz answer — CI/CD & GitOps · PDF #268
Topic: Explain Jenkins architecture.
Which boundary should be enforced?

A. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.

Why: A workflow runner executes submitted code. Log masking cannot stop a script from exfiltrating a secret it can read. Separate trust levels, constrain identity and ensure runner isolation and cleanup match the workload.

Practical takeaway: Test a fork or untrusted branch path to verify that privileged secrets and internal network access are unavailable.

Today's CI/CD & GitOps scenario quiz · PDF #269

Interview topic: What is Jenkins master-agent?

An untrusted pull request can modify code executed by a build job that also has production credentials.

Which boundary should be enforced?

A. Mask secrets in logs while allowing the untrusted script to read them.
B. Share one permanent administrator credential among all jobs.
C. Assume a self-hosted runner is isolated after every build without checking cleanup.
D. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
