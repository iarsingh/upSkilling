---
date: 2027-10-29
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0257
---

Previous quiz answer — Containers · PDF #256
Topic: What is BuildKit?
Which approach most directly reduces unnecessary runtime content?

B. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.

Why: Multi-stage builds separate build tooling from the runtime artifact. Layer history matters, and small images still need patching, scanning and secure runtime settings. Keep build inputs and dependency versions controlled.

Practical takeaway: Inspect the final artifact for required libraries, unwanted files and accidentally included secrets.

Today's Containers scenario quiz · PDF #257

Interview topic: Explain Docker networking troubleshooting.

A containerized service works on the host but cannot reach a peer service using localhost inside its own container.

Which explanation should guide the first network check?

A. Loopback refers to the container’s network namespace in the usual isolated setup; verify service addressing, network attachment and published ports.
B. Changing the logging driver automatically repairs service discovery.
C. A healthy host route proves every container namespace has the same connectivity.
D. Localhost always refers to every other container on the host.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
