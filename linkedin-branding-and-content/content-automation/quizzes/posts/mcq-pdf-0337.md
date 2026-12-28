---
date: 2029-06-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0337
---

Previous quiz answer — CI/CD & GitOps · PDF #336
Topic: Explain SBOM generation.
Which evidence most directly supports impact triage?

B. Link a component inventory and scan findings to deployed artifact identities, then assess affected versions and exposure.

Why: Component inventories and scans help identify potentially affected artifacts. Provenance, vulnerability status and runtime exploitability are different questions. Prioritize findings using version, reachability, permissions and business context.

Practical takeaway: Trace a deployed digest to its dependency inventory and document the remediation or reviewed exception.

Today's CI/CD & GitOps scenario quiz · PDF #337

Interview topic: What is pipeline observability?

A release pipeline is fast, but the smoke test never exercises the database path that repeatedly breaks after deployment.

Which improvement most directly increases useful release confidence?

A. Add more copies of an unrelated passing unit test.
B. Treat a green build as proof of all production behavior.
C. Ignore the failing integration test because it slows the pipeline.
D. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
