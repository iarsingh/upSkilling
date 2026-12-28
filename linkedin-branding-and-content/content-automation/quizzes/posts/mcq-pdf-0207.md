---
date: 2028-08-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0207
---

Previous quiz answer — Containers · PDF #206
Topic: What is Dockerfile?
Which correction is most accurate?

C. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Why: Operating-system containers share a kernel boundary, whereas virtual machines generally run guest kernels under a hypervisor. Security also depends on runtime privileges, host hardening, isolation and image provenance.

Practical takeaway: Document the runtime threat boundary instead of treating packaging as a complete security control.

Today's Containers scenario quiz · PDF #207

Interview topic: Explain Docker layers.

A production image contains the compiler, package cache and test dependencies used only during the build.

Which approach most directly reduces unnecessary runtime content?

A. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.
B. Treat a minimal image as proof that the application has no vulnerabilities.
C. Copy the entire build directory including credentials.
D. Remove files in a later layer and assume earlier layers no longer contain them.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
