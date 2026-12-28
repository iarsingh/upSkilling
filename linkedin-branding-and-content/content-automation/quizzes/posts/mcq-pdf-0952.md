---
date: 2029-09-23
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0952
---

Previous quiz answer — SRE & Engineering Judgement · PDF #951
Topic: Explain data drift remediation.
What is the strongest first response?

C. Check data and schema integrity, then assess distribution changes and available outcome metrics before retraining.

Why: An input shift can result from a genuine population change or a broken data pipeline. Drift is a diagnostic signal, not proof of degraded outcomes. Rule out corruption, segment the change and evaluate performance when labels are available.

Practical takeaway: Keep separate alerts for schema failures, feature drift and measured prediction quality.

Today's SRE & Engineering Judgement scenario quiz · PDF #952

Interview topic: Describe a feature store implementation.

Training uses a corrected daily aggregate, while online inference uses a differently implemented real-time calculation. Offline quality looks strong but production quality is weak.

Which change most directly addresses this risk?

A. Increase model size without inspecting the features.
B. Compare only column names and ignore transformation logic.
C. Align feature definitions and point-in-time semantics, then test training-serving parity and freshness.
D. Use future observations in training features to improve validation scores.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
