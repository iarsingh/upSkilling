---
date: 2033-06-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0967
---

Previous quiz answer — SRE & Engineering Judgement · PDF #966
Topic: Describe cluster networking debugging.
Which diagnostic sequence best narrows the failing layer?

C. Check the destination and port, listening socket, route and policy along the actual client-to-service path.

Why: Name resolution, routing, transport reachability and application responses are separate layers. Firewalls may treat protocols differently, and return paths matter. Collect evidence from the affected source and destination.

Practical takeaway: Use a minimal port-level test and inspect policy or packet evidence before making broad network changes.

Today's SRE & Engineering Judgement scenario quiz · PDF #967

Interview topic: Explain debugging service discovery issues.

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Change the CNI immediately without examining endpoints.
B. Increase the HPA maximum without checking port configuration.
C. Assume Running means every pod is ready to receive traffic.
D. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
