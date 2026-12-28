---
date: 2027-09-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0214
---

Previous quiz answer — Containers · PDF #213
Topic: Explain private registries.
Which release practice preserves artifact identity?

C. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.

Why: A content digest identifies particular bytes; tags are references that may be mutable. Trust verification additionally requires a policy for accepted signers or provenance. Store release metadata linking tests to the deployed digest.

Practical takeaway: Check the running image digest against the approved release artifact.

Today's Containers scenario quiz · PDF #214

Interview topic: What is OCI?

A team packages an application and dependencies into a container, then assumes the container supplies its own independent kernel like a virtual machine.

Which correction is most accurate?

A. Every container boots a separate guest kernel by definition.
B. Packaging an image alone guarantees a secure runtime configuration.
C. Containerization removes the need for host patching.
D. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
