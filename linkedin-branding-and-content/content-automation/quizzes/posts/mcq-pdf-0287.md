---
date: 2027-11-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0287
---

Previous quiz answer — CI/CD & GitOps · PDF #286
Topic: Explain artifact repositories.
Which release practice preserves artifact identity?

A. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.

Why: A content digest identifies particular bytes; tags are references that may be mutable. Trust verification additionally requires a policy for accepted signers or provenance. Store release metadata linking tests to the deployed digest.

Practical takeaway: Check the running image digest against the approved release artifact.

Today's CI/CD & GitOps scenario quiz · PDF #287

Interview topic: What is Nexus?

The release team tests an image by tag, but the tag is overwritten before production deploys.

Which release practice preserves artifact identity?

A. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.
B. Rebuild the image independently in each environment and assume the bytes match.
C. Treat a mutable latest tag as an immutable identifier.
D. Rely on the repository name alone to establish trust.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
