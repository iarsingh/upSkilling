---
date: 2029-05-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0807
---

Previous quiz answer — System Design · PDF #806
Topic: Explain golden paths.
Which improvement best supports useful adoption?

D. Observe user workflows, provide a supported path with actionable errors, and measure successful task completion and operational outcomes.

Why: A platform is a product for its users. Golden paths should encode useful defaults and guardrails while offering clear ownership and documented escape routes. Adoption and reliability need evidence beyond a polished interface.

Practical takeaway: Measure time to a correctly operating service and review where users abandon the supported path.

Today's System Design scenario quiz · PDF #807

Interview topic: What is multi-tenancy?

Two tenants share an application database. A request parameter chooses the tenant, but the service does not verify that the caller belongs to that tenant.

Which change is necessary to enforce the intended isolation?

A. Derive or validate tenant scope from trusted identity and enforce it on every relevant data and tool operation.
B. Use separate dashboard colors as the access boundary.
C. Trust any tenant ID supplied in the request body.
D. Cache results without including authorization scope.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
