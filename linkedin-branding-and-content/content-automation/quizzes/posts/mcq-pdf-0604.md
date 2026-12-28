---
date: 2028-10-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0604
---

Previous quiz answer — GCP & Cloud · PDF #603
Topic: What is SCC?
Which access design best reduces this exposure?

B. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's GCP & Cloud scenario quiz · PDF #604

Interview topic: Explain cloud audit logs.

A pod repeatedly restarts after a rollout. Its current log is empty because the failing process exits quickly.

Which evidence should you collect first?

A. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.
B. Grant cluster-admin to the application as the first fix.
C. Increase every limit without checking the failure reason.
D. Delete all affected pods before preserving evidence.

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
