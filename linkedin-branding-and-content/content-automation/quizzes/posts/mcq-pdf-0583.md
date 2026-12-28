---
date: 2028-09-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0583
---

Previous quiz answer — GCP & Cloud · PDF #582
Topic: Explain Binary Authorization.
Which release practice preserves artifact identity?

C. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.

Why: A content digest identifies particular bytes; tags are references that may be mutable. Trust verification additionally requires a policy for accepted signers or provenance. Store release metadata linking tests to the deployed digest.

Practical takeaway: Check the running image digest against the approved release artifact.

Today's GCP & Cloud scenario quiz · PDF #583

Interview topic: What is Cloud Build?

During a platform review, the team needs managed execution of build steps to produce tested software artifacts.

Which component or service most directly matches this requirement?

A. Cloud Build
B. Cloud Shell
C. Cloud VPN
D. Compute Engine

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
