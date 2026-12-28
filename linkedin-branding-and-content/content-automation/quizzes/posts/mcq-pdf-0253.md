---
date: 2028-11-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0253
---

Previous quiz answer — Containers · PDF #252
Topic: What is SELinux?
Which change most directly reduces the potential host impact?

C. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.

Why: Namespaces and cgroups provide isolation and resource accounting, but privileged access can undermine the boundary. Capabilities, syscall controls and mandatory access control can restrict behavior; they must be tested with application requirements.

Practical takeaway: Review host mounts, runtime sockets, capabilities and privilege settings as part of deployment policy.

Today's Containers scenario quiz · PDF #253

Interview topic: Explain image signing.

The release team tests an image by tag, but the tag is overwritten before production deploys.

Which release practice preserves artifact identity?

A. Treat a mutable latest tag as an immutable identifier.
B. Promote and deploy the tested immutable digest, with provenance or signature checks under a trusted policy.
C. Rebuild the image independently in each environment and assume the bytes match.
D. Rely on the repository name alone to establish trust.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
