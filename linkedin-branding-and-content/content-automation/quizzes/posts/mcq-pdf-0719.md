---
date: 2031-11-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0719
---

Previous quiz answer — Linux, Networking & Security · PDF #718
Topic: Explain threat modeling.
Which response is most appropriate?

B. Contain exposure by revoking or rotating access, preserve relevant evidence, assess scope and coordinate the incident response.

Why: Credential exposure requires containment and investigation, not merely file deletion. Preserve useful evidence, examine access and affected resources, and coordinate recovery under incident ownership. Avoid destructive actions that unnecessarily erase evidence.

Practical takeaway: Verify the old credential is rejected and track all consumers that need the replacement.

Today's Linux, Networking & Security scenario quiz · PDF #719

Interview topic: What is RBAC security?

A pod needs to read one configuration resource in its namespace, but its service account currently has cluster-wide administrative permissions.

Which adjustment best reduces unnecessary access?

A. Encode the service account token in Base64 and retain all permissions.
B. Keep cluster-admin because the pod is in its own namespace.
C. Use the same administrative identity for every workload.
D. Use a dedicated identity and a narrowly scoped role and binding for the required resource operations.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
