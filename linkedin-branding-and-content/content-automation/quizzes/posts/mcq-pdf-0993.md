---
date: 2033-08-21
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0993
---

Previous quiz answer — SRE & Engineering Judgement · PDF #992
Topic: Describe scaling Kafka infrastructure.
Which consumer design makes this failure safer?

A. Use a durable operation identifier and idempotent processing or atomic deduplication around the side effect.

Why: Many delivery configurations allow duplicates. Broker delivery guarantees do not automatically cover an external database or vendor API. Align acknowledgment, retry and deduplication with the actual side-effect boundary.

Practical takeaway: Test a crash after the side effect but before acknowledgment and verify there is no duplicate business action.

Today's SRE & Engineering Judgement scenario quiz · PDF #993

Interview topic: Explain implementing platform security.

A workload uses a shared administrator credential to read one service-specific resource. The credential can be reused outside the intended deployment context.

Which access design best reduces this exposure?

A. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.
B. Treat successful authentication as permission for every resource.
C. Keep a permanent administrator key but hide its filename.
D. Use a network address alone as proof of application identity.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
