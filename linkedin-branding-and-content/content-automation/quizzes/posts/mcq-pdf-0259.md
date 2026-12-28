---
date: 2028-12-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0259
---

Previous quiz answer — Containers · PDF #258
Topic: What are common Docker issues?
Which explanation should guide the first network check?

D. Loopback refers to the container’s network namespace in the usual isolated setup; verify service addressing, network attachment and published ports.

Why: Network namespaces can have distinct interfaces, loopback and routes. Bridge, host and overlay networking have different semantics. Inspect the actual network configuration and test each hop; avoid changing unrelated settings.

Practical takeaway: Capture the failing destination, resolved address and listening port before modifying network configuration.

Today's Containers scenario quiz · PDF #259

Interview topic: Explain container startup optimization.

A production image contains the compiler, package cache and test dependencies used only during the build.

Which approach most directly reduces unnecessary runtime content?

A. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.
B. Copy the entire build directory including credentials.
C. Treat a minimal image as proof that the application has no vulnerabilities.
D. Remove files in a later layer and assume earlier layers no longer contain them.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
