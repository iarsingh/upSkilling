---
date: 2027-09-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0208
---

Previous quiz answer — Containers · PDF #207
Topic: Explain Docker layers.
Which approach most directly reduces unnecessary runtime content?

A. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.

Why: Multi-stage builds separate build tooling from the runtime artifact. Layer history matters, and small images still need patching, scanning and secure runtime settings. Keep build inputs and dependency versions controlled.

Practical takeaway: Inspect the final artifact for required libraries, unwanted files and accidentally included secrets.

Today's Containers scenario quiz · PDF #208

Interview topic: What is multi-stage build?

A production image contains the compiler, package cache and test dependencies used only during the build.

Which approach most directly reduces unnecessary runtime content?

A. Treat a minimal image as proof that the application has no vulnerabilities.
B. Copy the entire build directory including credentials.
C. Remove files in a later layer and assume earlier layers no longer contain them.
D. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
