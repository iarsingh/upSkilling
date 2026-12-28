---
date: 2027-10-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0254
---

Previous quiz answer — Containers · PDF #253
Topic: Explain image signing.
Which release practice preserves artifact identity?

B. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.

Why: A content digest identifies particular bytes; tags are references that may be mutable. Trust verification additionally requires a policy for accepted signers or provenance. Store release metadata linking tests to the deployed digest.

Practical takeaway: Check the running image digest against the approved release artifact.

Today's Containers scenario quiz · PDF #254

Interview topic: What is Notary?

The release team tests an image by tag, but the tag is overwritten before production deploys.

Which release practice preserves artifact identity?

A. Rebuild the image independently in each environment and assume the bytes match.
B. Rely on the repository name alone to establish trust.
C. Treat a mutable latest tag as an immutable identifier.
D. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
