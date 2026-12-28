---
date: 2028-12-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0261
---

Previous quiz answer — Containers · PDF #260
Topic: Design a secure container platform.
Which correction is most accurate?

A. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Why: Operating-system containers share a kernel boundary, whereas virtual machines generally run guest kernels under a hypervisor. Security also depends on runtime privileges, host hardening, isolation and image provenance.

Practical takeaway: Document the runtime threat boundary instead of treating packaging as a complete security control.

Today's CI/CD & GitOps scenario quiz · PDF #261

Interview topic: What is CI/CD?

A release pipeline is fast, but the smoke test never exercises the database path that repeatedly breaks after deployment.

Which improvement most directly increases useful release confidence?

A. Treat a green build as proof of all production behavior.
B. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.
C. Ignore the failing integration test because it slows the pipeline.
D. Add more copies of an unrelated passing unit test.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
