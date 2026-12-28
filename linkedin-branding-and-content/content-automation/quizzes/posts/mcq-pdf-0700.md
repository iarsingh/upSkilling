---
date: 2029-01-14
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0700
---

Previous quiz answer — Linux, Networking & Security · PDF #699
Topic: What is DNS propagation?
What should the investigation check?

C. Inspect the intended DNS view, authoritative records, caching and client resolver path before changing the application.

Why: Split-horizon DNS can intentionally return different answers by network context. Caches and TTLs affect observed changes. Verify the authoritative data and the actual resolver used by the affected client.

Practical takeaway: Compare answers from the workload’s configured resolver and the relevant authoritative source.

Today's Linux, Networking & Security scenario quiz · PDF #700

Interview topic: Explain split horizon DNS.

A hostname resolves differently inside the private network and from a public resolver. Only internal clients should reach the private endpoint.

What should the investigation check?

A. Assume every resolver must always return the same address.
B. Change TLS verification settings to repair name resolution.
C. Treat a successful ping to an unrelated IP as proof that DNS is correct.
D. Inspect the intended DNS view, authoritative records, caching and client resolver path before changing the application.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
