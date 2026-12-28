---
date: 2027-09-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0227
---

Previous quiz answer — Containers · PDF #226
Topic: What is rootless Docker?
Which correction is most accurate?

C. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Why: Operating-system containers share a kernel boundary, whereas virtual machines generally run guest kernels under a hypervisor. Security also depends on runtime privileges, host hardening, isolation and image provenance.

Practical takeaway: Document the runtime threat boundary instead of treating packaging as a complete security control.

Today's Containers scenario quiz · PDF #227

Interview topic: Explain image scanning.

A critical issue is reported in a transitive dependency, but teams cannot identify which deployed artifacts contain it.

Which evidence most directly supports impact triage?

A. Treat the absence of a failed unit test as a complete vulnerability assessment.
B. Link a component inventory and scan findings to deployed artifact identities, then assess affected versions and exposure.
C. Assume a successful signature verification proves there are no vulnerabilities.
D. Use only the count of build steps to infer dependency safety.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
