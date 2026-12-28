---
date: 2027-10-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0255
---

Previous quiz answer — Containers · PDF #254
Topic: What is Notary?
Which release practice preserves artifact identity?

D. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.

Why: A content digest identifies particular bytes; tags are references that may be mutable. Trust verification additionally requires a policy for accepted signers or provenance. Store release metadata linking tests to the deployed digest.

Practical takeaway: Check the running image digest against the approved release artifact.

Today's Containers scenario quiz · PDF #255

Interview topic: Explain SBOM.

A critical issue is reported in a transitive dependency, but teams cannot identify which deployed artifacts contain it.

Which evidence most directly supports impact triage?

A. Treat the absence of a failed unit test as a complete vulnerability assessment.
B. Assume a successful signature verification proves there are no vulnerabilities.
C. Use only the count of build steps to infer dependency safety.
D. Link a component inventory and scan findings to deployed artifact identities, then assess affected versions and exposure.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
