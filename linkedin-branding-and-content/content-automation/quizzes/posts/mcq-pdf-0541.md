---
date: 2030-10-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0541
---

Previous quiz answer — Observability · PDF #540
Topic: Design an enterprise observability platform.
Which addition most directly closes this visibility gap?

D. Add a bounded synthetic or black-box transaction for the critical workflow alongside internal telemetry.

Why: Black-box checks observe externally visible behavior; internal telemetry helps explain failures. Combine complementary signals rather than treating any single tool or dashboard as full observability. Synthetic checks should avoid uncontrolled side effects.

Practical takeaway: Confirm that an intentionally broken critical workflow produces a detectable, actionable signal.

Today's GCP & Cloud scenario quiz · PDF #541

Interview topic: What is Google Cloud Platform?

A team is selecting a runtime for an HTTP workload. It has strict startup and networking requirements but limited capacity to operate cluster infrastructure.

What should drive the runtime decision?

A. Choose Kubernetes solely because the application is packaged in a container.
B. Compare workload requirements, operational ownership, scaling behavior and isolation constraints before choosing a managed runtime or cluster.
C. Assume every serverless runtime has identical startup and network behavior.
D. Select the platform with the most configuration options regardless of team capacity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
