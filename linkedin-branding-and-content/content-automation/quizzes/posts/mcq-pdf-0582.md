---
date: 2031-01-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0582
---

Previous quiz answer — GCP & Cloud · PDF #581
Topic: What is Container Registry?
Which release practice preserves artifact identity?

A. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.

Why: A content digest identifies particular bytes; tags are references that may be mutable. Trust verification additionally requires a policy for accepted signers or provenance. Store release metadata linking tests to the deployed digest.

Practical takeaway: Check the running image digest against the approved release artifact.

Today's GCP & Cloud scenario quiz · PDF #582

Interview topic: Explain Binary Authorization.

The release team tests an image by tag, but the tag is overwritten before production deploys.

Which release practice preserves artifact identity?

A. Rely on the repository name alone to establish trust.
B. Rebuild the image independently in each environment and assume the bytes match.
C. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.
D. Treat a mutable latest tag as an immutable identifier.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
