---
date: 2029-07-30
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0897
---

Previous quiz answer — SRE & Engineering Judgement · PDF #896
Topic: Describe an observability improvement project.
Which addition most directly closes this visibility gap?

D. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's SRE & Engineering Judgement scenario quiz · PDF #897

Interview topic: Explain a service mesh issue.

A Kubernetes Service has no working backends after a rollout. The pods are running, but callers receive connection failures.

What should you check before replacing the networking plugin?

A. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.
B. Increase the HPA maximum without checking port configuration.
C. Assume Running means every pod is ready to receive traffic.
D. Change the CNI immediately without examining endpoints.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
