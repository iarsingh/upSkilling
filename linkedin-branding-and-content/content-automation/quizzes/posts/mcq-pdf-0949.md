---
date: 2029-09-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0949
---

Previous quiz answer — SRE & Engineering Judgement · PDF #948
Topic: Describe GPU resource optimization.
Which validation must accompany a compression experiment?

C. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.

Why: Quantization reduces numerical precision, while pruning removes selected weights or structure. Speedups depend on runtime and hardware support; both may affect prediction quality. Artifact size alone is insufficient evidence.

Practical takeaway: Keep a baseline model and compare per-segment quality before promoting a compressed version.

Today's SRE & Engineering Judgement scenario quiz · PDF #949

Interview topic: Explain model deployment rollback.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Continue to full traffic because the build passed.
B. Rebuild a different artifact during promotion without repeating validation.
C. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
D. Compare only the number of deployment steps completed.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
