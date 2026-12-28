---
date: 2027-10-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0235
---

Previous quiz answer — Containers · PDF #234
Topic: What are slim images?
Which approach most directly reduces unnecessary runtime content?

B. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.

Why: Multi-stage builds separate build tooling from the runtime artifact. Layer history matters, and small images still need patching, scanning and secure runtime settings. Keep build inputs and dependency versions controlled.

Practical takeaway: Inspect the final artifact for required libraries, unwanted files and accidentally included secrets.

Today's Containers scenario quiz · PDF #235

Interview topic: Explain image optimization.

A production image contains the compiler, package cache and test dependencies used only during the build.

Which approach most directly reduces unnecessary runtime content?

A. Remove files in a later layer and assume earlier layers no longer contain them.
B. Copy the entire build directory including credentials.
C. Treat a minimal image as proof that the application has no vulnerabilities.
D. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
