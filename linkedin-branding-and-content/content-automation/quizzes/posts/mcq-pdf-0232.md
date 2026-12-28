---
date: 2027-10-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0232
---

Previous quiz answer — Containers · PDF #231
Topic: Explain container lifecycle.
Which correction is most accurate?

A. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Why: Operating-system containers share a kernel boundary, whereas virtual machines generally run guest kernels under a hypervisor. Security also depends on runtime privileges, host hardening, isolation and image provenance.

Practical takeaway: Document the runtime threat boundary instead of treating packaging as a complete security control.

Today's Containers scenario quiz · PDF #232

Interview topic: What is image immutability?

The release team tests an image by tag, but the tag is overwritten before production deploys.

Which release practice preserves artifact identity?

A. Treat a mutable latest tag as an immutable identifier.
B. Rely on the repository name alone to establish trust.
C. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.
D. Rebuild the image independently in each environment and assume the bytes match.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
