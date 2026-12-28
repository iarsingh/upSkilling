---
date: 2029-07-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0888
---

Previous quiz answer — SRE & Engineering Judgement · PDF #887
Topic: Explain your Kubernetes troubleshooting process.
What does ROC-AUC principally summarize?

C. Ranking discrimination across thresholds using true-positive and false-positive rates.

Why: ROC-AUC summarizes the ROC curve and reflects how well positive examples rank above negatives. It does not establish calibration or performance at a specific threshold. For rare positives, inspect precision-recall behavior as well.

Practical takeaway: Report metrics at the actual operating threshold alongside aggregate ranking metrics.

Today's SRE & Engineering Judgement scenario quiz · PDF #888

Interview topic: Describe a DNS outage scenario.

A customer-facing service is failing during a recent release. Several engineers start changing unrelated settings, and nobody owns communication or the recovery decision.

Which incident response is strongest?

A. Delay mitigation until one engineer proves the complete root cause.
B. Assign incident roles, assess impact, coordinate a safe mitigation, and preserve a timeline for follow-up learning.
C. Let all responders independently change production without coordination.
D. Treat finding one person to blame as the incident’s success criterion.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
