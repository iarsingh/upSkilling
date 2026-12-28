---
date: 2028-12-16
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0260
---

Previous quiz answer — Containers · PDF #259
Topic: Explain container startup optimization.
Which approach most directly reduces unnecessary runtime content?

A. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.

Why: Multi-stage builds separate build tooling from the runtime artifact. Layer history matters, and small images still need patching, scanning and secure runtime settings. Keep build inputs and dependency versions controlled.

Practical takeaway: Inspect the final artifact for required libraries, unwanted files and accidentally included secrets.

Today's Containers scenario quiz · PDF #260

Interview topic: Design a secure container platform.

A team packages an application and dependencies into a container, then assumes the container supplies its own independent kernel like a virtual machine.

Which correction is most accurate?

A. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.
B. Every container boots a separate guest kernel by definition.
C. Containerization removes the need for host patching.
D. Packaging an image alone guarantees a secure runtime configuration.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
