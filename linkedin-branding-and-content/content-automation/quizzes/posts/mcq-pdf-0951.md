---
date: 2029-09-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0951
---

Previous quiz answer — SRE & Engineering Judgement · PDF #950
Topic: Describe ML monitoring implementation.
Which monitoring design would best expose this failure?

D. Track delayed outcome quality and segment-level errors alongside latency, failures and data-health signals.

Why: System health and predictive quality are different dimensions. Join predictions to trustworthy outcomes where permitted and examine relevant segments. Explainability and fairness reviews need domain context and do not replace performance evaluation.

Practical takeaway: Define owners and safe fallback actions for both service-health and prediction-quality alerts.

Today's SRE & Engineering Judgement scenario quiz · PDF #951

Interview topic: Explain data drift remediation.

A feature-distribution alert fires after a product launch. Ground-truth labels arrive a week later, and an upstream schema change was deployed yesterday.

What is the strongest first response?

A. Retrain and promote a model solely because a drift statistic crossed a threshold.
B. Assume every input shift proves concept drift.
C. Check data and schema integrity, then assess distribution changes and available outcome metrics before retraining.
D. Ignore the alert until annual model review.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
