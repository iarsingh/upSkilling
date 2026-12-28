---
date: 2032-11-10
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0871
---

Previous quiz answer — SRE & Engineering Judgement · PDF #870
Topic: Describe a cloud cost optimization initiative.
Which validation must accompany a compression experiment?

C. Measure quality, tail latency, memory and hardware compatibility against the baseline on representative inputs.

Why: Quantization reduces numerical precision, while pruning removes selected weights or structure. Speedups depend on runtime and hardware support; both may affect prediction quality. Artifact size alone is insufficient evidence.

Practical takeaway: Keep a baseline model and compare per-segment quality before promoting a compressed version.

Today's SRE & Engineering Judgement scenario quiz · PDF #871

Interview topic: Explain a CI/CD pipeline failure.

A release pipeline is fast, but the smoke test never exercises the database path that repeatedly breaks after deployment.

Which improvement most directly increases useful release confidence?

A. Ignore the failing integration test because it slows the pipeline.
B. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.
C. Treat a green build as proof of all production behavior.
D. Add more copies of an unrelated passing unit test.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
