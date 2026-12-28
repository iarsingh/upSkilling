---
date: 2028-11-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0242
---

Previous quiz answer — Containers · PDF #241
Topic: Explain build cache.
Which approach most directly reduces unnecessary runtime content?

C. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.

Why: Multi-stage builds separate build tooling from the runtime artifact. Layer history matters, and small images still need patching, scanning and secure runtime settings. Keep build inputs and dependency versions controlled.

Practical takeaway: Inspect the final artifact for required libraries, unwanted files and accidentally included secrets.

Today's Containers scenario quiz · PDF #242

Interview topic: What is docker exec?

A team packages an application and dependencies into a container, then assumes the container supplies its own independent kernel like a virtual machine.

Which correction is most accurate?

A. Every container boots a separate guest kernel by definition.
B. Containerization removes the need for host patching.
C. Packaging an image alone guarantees a secure runtime configuration.
D. Containers normally share the host kernel and use isolation and resource-control mechanisms; a container image is not a complete VM.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
