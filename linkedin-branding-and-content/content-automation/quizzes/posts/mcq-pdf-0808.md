---
date: 2029-05-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0808
---

Previous quiz answer — System Design · PDF #807
Topic: What is multi-tenancy?
Which change is necessary to enforce the intended isolation?

A. Derive or validate tenant scope from trusted identity and enforce it on every relevant data and tool operation.

Why: Tenant isolation requires consistent authorization and data scoping. It must cover queries, caches, background jobs and administrative paths. Separate infrastructure may help, but does not by itself repair application authorization errors.

Practical takeaway: Test cross-tenant reads and writes, including cache hits and background processing.

Today's System Design scenario quiz · PDF #808

Interview topic: Explain tenant isolation.

Two tenants share an application database. A request parameter chooses the tenant, but the service does not verify that the caller belongs to that tenant.

Which change is necessary to enforce the intended isolation?

A. Trust any tenant ID supplied in the request body.
B. Cache results without including authorization scope.
C. Derive or validate tenant scope from trusted identity and enforce it on every relevant data and tool operation.
D. Use separate dashboard colors as the access boundary.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
