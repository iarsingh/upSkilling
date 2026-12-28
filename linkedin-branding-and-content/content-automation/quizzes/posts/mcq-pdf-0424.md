---
date: 2028-04-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0424
---

Previous quiz answer — Terraform & IaC · PDF #423
Topic: What is multi-region deployment?
Which action most directly establishes recovery readiness?

C. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.

Why: Replication can copy unwanted changes and does not replace all backup needs. Recovery objectives guide architecture and exercises. Failover includes data, identity, dependencies, capacity, DNS or routing, and operator procedures.

Practical takeaway: Run a bounded recovery exercise and record the actual restoration point and elapsed recovery time.

Today's Terraform & IaC scenario quiz · PDF #424

Interview topic: Explain Terraform pipelines.

A planned infrastructure change unexpectedly replaces a stateful database that should have been preserved.

What should happen before apply?

A. Run destroy first to make the plan simpler.
B. Inspect the replacement reason and dependencies, validate the intended lifecycle, and review a protected recovery path.
C. Apply immediately because a plan is equivalent to approval.
D. Ignore replacement actions if resource names look familiar.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Terraform #InfrastructureAsCode #DevOps
