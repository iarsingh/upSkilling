---
date: 2028-11-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0634
---

Previous quiz answer — GCP & Cloud · PDF #633
Topic: What is cloud IAM best practice?
Which access design best reduces this exposure?

A. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's GCP & Cloud scenario quiz · PDF #634

Interview topic: Explain GKE Autopilot.

A team is selecting a runtime for an HTTP workload. It has strict startup and networking requirements but limited capacity to operate cluster infrastructure.

What should drive the runtime decision?

A. Select the platform with the most configuration options regardless of team capacity.
B. Assume every serverless runtime has identical startup and network behavior.
C. Compare workload requirements, operational ownership, scaling behavior and isolation constraints before choosing a managed runtime or cluster.
D. Choose Kubernetes solely because the application is packaged in a container.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
