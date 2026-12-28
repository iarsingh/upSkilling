---
date: 2027-10-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0256
---

Previous quiz answer — Containers · PDF #255
Topic: Explain SBOM.
Which evidence most directly supports impact triage?

D. Link a component inventory and scan findings to deployed artifact identities, then assess affected versions and exposure.

Why: Component inventories and scans help identify potentially affected artifacts. Provenance, vulnerability status and runtime exploitability are different questions. Prioritize findings using version, reachability, permissions and business context.

Practical takeaway: Trace a deployed digest to its dependency inventory and document the remediation or reviewed exception.

Today's Containers scenario quiz · PDF #256

Interview topic: What is BuildKit?

A production image contains the compiler, package cache and test dependencies used only during the build.

Which approach most directly reduces unnecessary runtime content?

A. Remove files in a later layer and assume earlier layers no longer contain them.
B. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.
C. Treat a minimal image as proof that the application has no vulnerabilities.
D. Copy the entire build directory including credentials.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
