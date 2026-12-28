---
date: 2028-10-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0614
---

Previous quiz answer — GCP & Cloud · PDF #613
Topic: What is BeyondCorp?
Which access design best reduces this exposure?

A. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's GCP & Cloud scenario quiz · PDF #614

Interview topic: Explain cloud migration strategies.

A team plans to move a stateful service to a new platform in one cutover, with no reconciliation checks or route back if writes diverge.

Which plan better controls migration risk?

A. Move all traffic at once and compare only the homepage response.
B. Delete the old system before validating the new data path.
C. Assume identical infrastructure names imply equivalent behavior.
D. Use explicit compatibility and data-validation checks, staged exposure, a cutover owner and a tested recovery or rollback plan.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
