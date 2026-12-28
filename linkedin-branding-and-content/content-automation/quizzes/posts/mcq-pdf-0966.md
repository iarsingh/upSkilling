---
date: 2033-06-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0966
---

Previous quiz answer — SRE & Engineering Judgement · PDF #965
Topic: Explain storage outage troubleshooting.
Which design best meets a requirement to retain that data across replacement?

B. Use storage with the required persistence and access semantics, and test restore and attachment behavior.

Why: Container writable layers are not a durable data strategy. Persistent volumes, managed storage and backups have different guarantees. Check access modes, failure domains, consistency and recovery objectives, not just the existence of a mount.

Practical takeaway: Replace the workload deliberately and verify both data survival and recovery from backup.

Today's SRE & Engineering Judgement scenario quiz · PDF #966

Interview topic: Describe cluster networking debugging.

A client can resolve a service name but times out when connecting. The service works from another network segment.

Which diagnostic sequence best narrows the failing layer?

A. Assume successful DNS resolution guarantees a working TCP connection.
B. Reconfigure every network component simultaneously.
C. Check the destination and port, listening socket, route and policy along the actual client-to-service path.
D. Treat failed ICMP alone as proof that the application’s TCP port is unreachable.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
