---
date: 2029-07-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0887
---

Previous quiz answer — SRE & Engineering Judgement · PDF #886
Topic: Describe a GitOps implementation.
Why does this happen, and how should the intended change be retained?

A. The controller reconciles declared desired state; record the intended change in the approved source of truth.

Why: Reconciliation compares live resources with declared desired state. Emergency changes need an explicit process to update that state and preserve an audit trail. The source of truth and reconciliation policy should be documented.

Practical takeaway: After emergency recovery, reconcile the durable configuration so the next sync does not undo the fix.

Today's SRE & Engineering Judgement scenario quiz · PDF #887

Interview topic: Explain your Kubernetes troubleshooting process.

Two fraud models must be compared across classification thresholds before a business operating point is chosen.

What does ROC-AUC principally summarize?

A. The calibrated probability that every individual prediction is correct.
B. A guarantee of high precision at the deployed threshold.
C. Ranking discrimination across thresholds using true-positive and false-positive rates.
D. The latency of a model-serving endpoint.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
