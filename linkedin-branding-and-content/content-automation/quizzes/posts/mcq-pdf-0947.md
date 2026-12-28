---
date: 2029-09-18
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0947
---

Previous quiz answer — SRE & Engineering Judgement · PDF #946
Topic: Describe implementing DR architecture.
Which action most directly establishes recovery readiness?

C. Define RTO and RPO, test restore and failover, and measure data loss and recovery time against those objectives.

Why: Replication can copy unwanted changes and does not replace all backup needs. Recovery objectives guide architecture and exercises. Failover includes data, identity, dependencies, capacity, DNS or routing, and operator procedures.

Practical takeaway: Run a bounded recovery exercise and record the actual restoration point and elapsed recovery time.

Today's SRE & Engineering Judgement scenario quiz · PDF #947

Interview topic: Explain scaling ML inference systems.

An inference API meets average latency targets, but its p99 latency rises sharply when requests contain large payloads and the model is cold.

What should the team measure before selecting an optimization?

A. Compare only average latency from a warm single-request test.
B. Increase batch size without measuring request deadlines.
C. Choose an optimization solely from the model’s parameter count.
D. Break down queueing, preprocessing, model execution and cold-start latency under representative payloads.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
