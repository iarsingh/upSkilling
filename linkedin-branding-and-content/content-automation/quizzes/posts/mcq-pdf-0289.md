---
date: 2027-11-30
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0289
---

Previous quiz answer — CI/CD & GitOps · PDF #288
Topic: Explain JFrog Artifactory.
Which release practice preserves artifact identity?

A. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.

Why: A content digest identifies particular bytes; tags are references that may be mutable. Trust verification additionally requires a policy for accepted signers or provenance. Store release metadata linking tests to the deployed digest.

Practical takeaway: Check the running image digest against the approved release artifact.

Today's CI/CD & GitOps scenario quiz · PDF #289

Interview topic: What is semantic versioning?

A long-lived feature branch diverges from the release branch. The team repeatedly resolves large conflicts immediately before deployment.

Which practice most directly reduces integration risk?

A. Integrate small changes frequently with automated checks and explicit review of conflicting intent.
B. Keep changes isolated for longer so conflicts grow before review.
C. Resolve every conflict by choosing one side without understanding behavior.
D. Use version numbers as a replacement for compatibility testing.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
