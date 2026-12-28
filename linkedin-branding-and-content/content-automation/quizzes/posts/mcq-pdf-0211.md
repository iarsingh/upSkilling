---
date: 2027-09-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0211
---

Previous quiz answer — Containers · PDF #210
Topic: What is Docker Hub?
Which correction is most accurate?

A. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Why: Operating-system containers share a kernel boundary, whereas virtual machines generally run guest kernels under a hypervisor. Security also depends on runtime privileges, host hardening, isolation and image provenance.

Practical takeaway: Document the runtime threat boundary instead of treating packaging as a complete security control.

Today's Containers scenario quiz · PDF #211

Interview topic: Explain image tagging.

The release team tests an image by tag, but the tag is overwritten before production deploys.

Which release practice preserves artifact identity?

A. Treat a mutable latest tag as an immutable identifier.
B. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.
C. Rebuild the image independently in each environment and assume the bytes match.
D. Rely on the repository name alone to establish trust.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
