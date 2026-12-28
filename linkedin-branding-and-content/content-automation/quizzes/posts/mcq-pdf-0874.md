---
date: 2029-07-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0874
---

Previous quiz answer — SRE & Engineering Judgement · PDF #873
Topic: Explain a Kubernetes upgrade challenge.
Which combination best supports that goal?

C. Configure an appropriate PDB, spread replicas across failure domains, and verify spare capacity and readiness.

Why: PDBs constrain supported voluntary evictions; they do not prevent involuntary failures. Resource requests affect scheduling, limits constrain usage, and available replacement capacity matters during a drain.

Practical takeaway: Run a controlled drain and verify replacement pods become ready without violating the service objective.

Today's SRE & Engineering Judgement scenario quiz · PDF #874

Interview topic: Describe a security incident response.

A production credential appears in an unauthorized location. The team does not yet know whether it has been used.

Which response is most appropriate?

A. Wait for confirmed misuse before limiting access.
B. Post the credential in a broader channel to ask who recognizes it.
C. Delete the visible copy and assume the credential is safe.
D. Contain exposure by revoking or rotating access, preserve relevant evidence, assess scope and coordinate the incident response.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
