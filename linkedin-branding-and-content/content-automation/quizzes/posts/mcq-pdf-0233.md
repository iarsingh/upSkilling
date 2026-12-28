---
date: 2028-10-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0233
---

Previous quiz answer — Containers · PDF #232
Topic: What is image immutability?
Which release practice preserves artifact identity?

C. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.

Why: A content digest identifies particular bytes; tags are references that may be mutable. Trust verification additionally requires a policy for accepted signers or provenance. Store release metadata linking tests to the deployed digest.

Practical takeaway: Check the running image digest against the approved release artifact.

Today's Containers scenario quiz · PDF #233

Interview topic: Explain distroless images.

A production image contains the compiler, package cache and test dependencies used only during the build.

Which approach most directly reduces unnecessary runtime content?

A. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.
B. Remove files in a later layer and assume earlier layers no longer contain them.
C. Copy the entire build directory including credentials.
D. Treat a minimal image as proof that the application has no vulnerabilities.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
