---
date: 2029-07-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0357
---

Previous quiz answer — CI/CD & GitOps · PDF #356
Topic: Explain pipeline scalability.
Which boundary should be enforced?

C. Run untrusted validation without privileged credentials, and use a separate trusted release path with tightly scoped identity.

Why: A workflow runner executes submitted code. Log masking cannot stop a script from exfiltrating a secret it can read. Separate trust levels, constrain identity and ensure runner isolation and cleanup match the workload.

Practical takeaway: Test a fork or untrusted branch path to verify that privileged secrets and internal network access are unavailable.

Today's CI/CD & GitOps scenario quiz · PDF #357

Interview topic: What is monorepo CI?

A long-lived feature branch diverges from the release branch. The team repeatedly resolves large conflicts immediately before deployment.

Which practice most directly reduces integration risk?

A. Resolve every conflict by choosing one side without understanding behavior.
B. Integrate small changes frequently with automated checks and explicit review of conflicting intent.
C. Use version numbers as a replacement for compatibility testing.
D. Keep changes isolated for longer so conflicts grow before review.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
