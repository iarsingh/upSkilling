---
date: 2029-11-04
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0994
---

Previous quiz answer — SRE & Engineering Judgement · PDF #993
Topic: Explain implementing platform security.
Which access design best reduces this exposure?

A. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Why: Authentication establishes an identity; authorization decides allowed actions and resources. Constrain both the credential issuance path and resource permissions. Network boundaries complement identity checks but do not replace them.

Practical takeaway: Verify that the same identity is denied access to unrelated resources and cannot be issued from an untrusted context.

Today's SRE & Engineering Judgement scenario quiz · PDF #994

Interview topic: Describe optimizing Kubernetes costs.

A team wants to shrink a model for constrained inference hardware without making unacceptable prediction errors.

Which validation must accompany a compression experiment?

A. Assume smaller files always produce lower end-to-end latency.
B. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.
C. Check only that the compressed artifact loads.
D. Remove all difficult examples from the benchmark.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
