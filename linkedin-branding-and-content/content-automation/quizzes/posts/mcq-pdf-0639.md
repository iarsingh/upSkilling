---
date: 2031-05-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0639
---

Previous quiz answer — GCP & Cloud · PDF #638
Topic: Explain Workload Identity Federation.
Which access design best reduces this exposure?

B. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's GCP & Cloud scenario quiz · PDF #639

Interview topic: What is cloud shell?

During a platform review, the team needs an interactive browser-accessible development shell for managing cloud resources.

Which component or service most directly matches this requirement?

A. Google Kubernetes Engine
B. Cloud Shell
C. Cloud Armor
D. Cloud Interconnect

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
