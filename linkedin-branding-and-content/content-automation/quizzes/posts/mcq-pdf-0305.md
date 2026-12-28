---
date: 2027-12-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0305
---

Previous quiz answer — CI/CD & GitOps · PDF #304
Topic: Explain pipeline parallelism.
Which boundary should be enforced?

D. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.

Why: A workflow runner executes submitted code. Log masking cannot stop a script from exfiltrating a secret it can read. Separate trust levels, constrain identity and ensure runner isolation and cleanup match the workload.

Practical takeaway: Test a fork or untrusted branch path to verify that privileged secrets and internal network access are unavailable.

Today's CI/CD & GitOps scenario quiz · PDF #305

Interview topic: What is deployment gating?

A release pipeline is fast, but the smoke test never exercises the database path that repeatedly breaks after deployment.

Which improvement most directly increases useful release confidence?

A. Add more copies of an unrelated passing unit test.
B. Treat a green build as proof of all production behavior.
C. Ignore the failing integration test because it slows the pipeline.
D. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
