---
date: 2028-01-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0345
---

Previous quiz answer — CI/CD & GitOps · PDF #344
Topic: Explain pipeline security.
Which boundary should be enforced?

A. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.

Why: A workflow runner executes submitted code. Log masking cannot stop a script from exfiltrating a secret it can read. Separate trust levels, constrain identity and ensure runner isolation and cleanup match the workload.

Practical takeaway: Test a fork or untrusted branch path to verify that privileged secrets and internal network access are unavailable.

Today's CI/CD & GitOps scenario quiz · PDF #345

Interview topic: What are ephemeral environments?

A release pipeline is fast, but the smoke test never exercises the database path that repeatedly breaks after deployment.

Which improvement most directly increases useful release confidence?

A. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.
B. Add more copies of an unrelated passing unit test.
C. Ignore the failing integration test because it slows the pipeline.
D. Treat a green build as proof of all production behavior.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
