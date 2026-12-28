---
date: 2028-08-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0209
---

Previous quiz answer — Containers · PDF #208
Topic: What is multi-stage build?
Which approach most directly reduces unnecessary runtime content?

D. Use a multi-stage build and copy only required runtime artifacts into a suitable final image.

Why: Multi-stage builds separate build tooling from the runtime artifact. Layer history matters, and small images still need patching, scanning and secure runtime settings. Keep build inputs and dependency versions controlled.

Practical takeaway: Inspect the final artifact for required libraries, unwanted files and accidentally included secrets.

Today's Containers scenario quiz · PDF #209

Interview topic: Explain Docker Compose.

A developer runs an API and database as separate local containers. The API starts before the database is ready to accept queries.

Which behavior makes the application startup more robust?

A. Use appropriate health signaling and bounded application connection retries rather than treating process start order as readiness.
B. Add a fixed delay and treat it as a universal readiness guarantee.
C. Assume a started database process is always ready for queries.
D. Store the only database copy in the API container’s temporary filesystem.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
