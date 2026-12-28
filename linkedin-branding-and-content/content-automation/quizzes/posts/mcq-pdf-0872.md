---
date: 2032-11-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0872
---

Previous quiz answer — SRE & Engineering Judgement · PDF #871
Topic: Explain a CI/CD pipeline failure.
Which improvement most directly increases useful release confidence?

B. Add a bounded, representative test for the critical dependency path and make its failure actionable in the release gate.

Why: Unit, integration, regression and smoke tests provide different evidence. Select tests around realistic failure risks and keep results attributable. Diagnose flaky tests instead of normalizing failures or blindly increasing test count.

Practical takeaway: For each gate, state the failure it detects, its runtime budget and who responds when it fails.

Today's SRE & Engineering Judgement scenario quiz · PDF #872

Interview topic: Describe a Terraform state issue.

Two automation jobs try to change resources managed by the same Terraform state at the same time.

Which practice most directly protects state coordination?

A. Copy the state into separate writable files and apply both independently.
B. Use a secured remote backend with supported locking and serialize operations for the same state.
C. Delete the lock without checking whether an operation is still running.
D. Disable locking whenever another job is active.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
