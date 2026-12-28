---
date: 2027-04-14
slot: 02:00
format: mcq
status: scheduled
questionId: system-design-12
---

Previous quiz answer — DevSecOps
Which change best reduces unnecessary exposure while preserving useful evidence?

B. Collect only required fields, redact sensitive values and restrict access and retention

Why: Design logs around the evidence required: actor, action, resource, time and outcome, plus justified context. Minimize or redact secrets and sensitive data at ingestion, and control retention and access. Handle already exposed credentials and data separately.

Practical takeaway: Test redaction with representative payloads and avoid copying sensitive values into exception messages or tracing attributes.

Today's System Design scenario quiz

A popular tenant becomes a hot partition because every request uses tenant ID as the sole partition key. Adding storage nodes does not spread that tenant’s traffic.

What should you evaluate?

A. Keep the same key and assume every new node fixes skew
B. Disable all monitoring
C. A partitioning scheme that splits the hot tenant’s workload while preserving required query patterns
D. Send all tenants to one partition

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
